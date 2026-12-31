//! Síntese e playback dos alertas sonoros (GOAL §7). Os modelos são
//! gerados proceduralmente, exceto `VoiceTremBala`, que usa uma gravação
//! embutida no binário. Todos passam pelos limites de segurança
//! auditiva do Anexo B: cap em -6 dBFS e fade-in de 30ms.
//!
//! `rodio::OutputStream` embrulha um `cpal::Stream`, que não é `Send`/`Sync`
//! em todas as plataformas — então, como em `audio::capture`, o stream de
//! saída vive confinado numa única thread dedicada, controlada por um canal.

use std::path::PathBuf;
use std::sync::mpsc::{self, Sender};
use std::time::Duration;

use rodio::source::{SineWave, Source};
use rodio::{OutputStream, Sink};
use serde::{Deserialize, Serialize};

use crate::constants::{MAX_ALERT_DBFS, SOUND_FADE_IN_MS};

#[derive(Debug, Clone, Copy, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
pub enum SoundModel {
    SoftChime,
    Beep,
    DoubleBeep,
    Siren,
    StaticBurst,
    VoicePtBr,
    VoiceTremBala,
    Heartbeat,
    Custom,
}

#[derive(thiserror::Error, Debug)]
pub enum AlertAudioError {
    #[error("não foi possível abrir o dispositivo de saída de áudio: {0}")]
    OutputDevice(String),
    #[error("arquivo de som customizado inválido: {0}")]
    InvalidCustomFile(String),
}

/// "Fala baixo!" do Trem Bala (TVC), embutido para funcionar offline e em
/// qualquer plataforma sem depender do caminho de instalação.
const TREM_BALA_MP3: &[u8] = include_bytes!("../../assets/sounds/fala_baixo_trem_bala.mp3");

/// A gravação tem pico em -7,6 dBFS; o ganho a leva para perto de 0 dBFS, como
/// os sons sintetizados, sem passar de 1.0 (fade-in e teto vêm depois).
const TREM_BALA_GAIN: f32 = 2.3;

/// Amplitude linear máxima permitida, derivada do teto de -6 dBFS.
fn max_amplitude() -> f32 {
    10f32.powf(MAX_ALERT_DBFS / 20.0)
}

/// Converte volume 0-100 (config do usuário) em amplitude linear, já
/// respeitando o teto de segurança — nunca pode passar de `max_amplitude()`.
fn volume_to_amplitude(volume_percent: u8) -> f32 {
    (volume_percent.min(100) as f32 / 100.0) * max_amplitude()
}

/// Ruído branco simples via xorshift32 — evita puxar uma dependência de `rand`
/// só para gerar o `static_burst`.
struct WhiteNoise {
    state: u32,
    remaining: usize,
}

impl WhiteNoise {
    fn new(duration: Duration, sample_rate: u32) -> Self {
        Self {
            state: 0x9E3779B9,
            remaining: (duration.as_secs_f32() * sample_rate as f32) as usize,
        }
    }

    fn next_u32(&mut self) -> u32 {
        self.state ^= self.state << 13;
        self.state ^= self.state >> 17;
        self.state ^= self.state << 5;
        self.state
    }
}

impl Iterator for WhiteNoise {
    type Item = f32;
    fn next(&mut self) -> Option<f32> {
        if self.remaining == 0 {
            return None;
        }
        self.remaining -= 1;
        let v = self.next_u32();
        Some(((v as f32 / u32::MAX as f32) * 2.0) - 1.0)
    }
}

impl Source for WhiteNoise {
    fn current_frame_len(&self) -> Option<usize> {
        None
    }
    fn channels(&self) -> u16 {
        1
    }
    fn sample_rate(&self) -> u32 {
        48_000
    }
    fn total_duration(&self) -> Option<Duration> {
        None
    }
}

/// Sirene ascendente-descendente: seno com frequência variando em rampa.
struct SirenSweep {
    sample_rate: u32,
    phase: f32,
    t: f32,
    duration_s: f32,
}

impl SirenSweep {
    fn new(duration: Duration) -> Self {
        Self {
            sample_rate: 48_000,
            phase: 0.0,
            t: 0.0,
            duration_s: duration.as_secs_f32(),
        }
    }
}

impl Iterator for SirenSweep {
    type Item = f32;
    fn next(&mut self) -> Option<f32> {
        if self.t >= self.duration_s {
            return None;
        }
        // meio ciclo de rampa sobe 600->1200Hz, outro meio desce.
        let cycle = (self.t / (self.duration_s / 2.0)).min(1.999);
        let freq = if cycle < 1.0 {
            600.0 + cycle * 600.0
        } else {
            1200.0 - (cycle - 1.0) * 600.0
        };
        self.phase += freq / self.sample_rate as f32;
        self.t += 1.0 / self.sample_rate as f32;
        Some((self.phase * std::f32::consts::TAU).sin())
    }
}

impl Source for SirenSweep {
    fn current_frame_len(&self) -> Option<usize> {
        None
    }
    fn channels(&self) -> u16 {
        1
    }
    fn sample_rate(&self) -> u32 {
        self.sample_rate
    }
    fn total_duration(&self) -> Option<Duration> {
        Some(Duration::from_secs_f32(self.duration_s))
    }
}

fn tone(freq: f32, duration: Duration) -> Box<dyn Source<Item = f32> + Send> {
    Box::new(
        SineWave::new(freq)
            .take_duration(duration)
            .fade_in(Duration::from_millis(SOUND_FADE_IN_MS as u64)),
    )
}

fn silence(duration: Duration) -> Box<dyn Source<Item = f32> + Send> {
    Box::new(rodio::source::Zero::<f32>::new(1, 48_000).take_duration(duration))
}

/// Monta a sequência de fontes (não amplificadas) para um modelo, com base no
/// escalonamento atual (0-5) para variações como o heartbeat acelerando.
///
/// Cada elemento é tocado em sequência via `Sink::append` — o `Sink` do rodio
/// já enfileira sources automaticamente, então não é preciso um combinator de
/// concatenação com metadados de `Source` (que o rodio 0.19 não expõe para
/// tipos dinâmicos heterogêneos).
fn build_source(model: SoundModel, escalation: u32) -> Vec<Box<dyn Source<Item = f32> + Send>> {
    match model {
        SoundModel::SoftChime => vec![
            tone(880.0, Duration::from_millis(180)),
            silence(Duration::from_millis(60)),
            tone(1320.0, Duration::from_millis(220)),
        ],
        SoundModel::Beep => vec![tone(880.0, Duration::from_millis(200))],
        SoundModel::DoubleBeep => vec![
            tone(880.0, Duration::from_millis(120)),
            silence(Duration::from_millis(80)),
            tone(880.0, Duration::from_millis(120)),
        ],
        SoundModel::Siren => vec![Box::new(
            SirenSweep::new(Duration::from_millis(1600))
                .fade_in(Duration::from_millis(SOUND_FADE_IN_MS as u64)),
        )],
        SoundModel::StaticBurst => vec![Box::new(
            WhiteNoise::new(Duration::from_millis(220), 48_000)
                .fade_in(Duration::from_millis(SOUND_FADE_IN_MS as u64)),
        )],
        // Sem asset de voz gravada: usa um padrão de dois tons graves distinto,
        // documentado como o modelo mais eficaz na prática por depender de fala
        // real (GOAL §7.2) — gravação fica no roadmap, `custom` cobre o caso hoje.
        SoundModel::VoicePtBr => vec![
            tone(440.0, Duration::from_millis(150)),
            silence(Duration::from_millis(40)),
            tone(370.0, Duration::from_millis(220)),
        ],
        SoundModel::VoiceTremBala => {
            match rodio::Decoder::new(std::io::Cursor::new(TREM_BALA_MP3)) {
                Ok(decoded) => vec![Box::new(
                    decoded
                        .convert_samples::<f32>()
                        .amplify(TREM_BALA_GAIN)
                        .fade_in(Duration::from_millis(SOUND_FADE_IN_MS as u64)),
                )],
                Err(e) => {
                    log::error!("falha ao decodificar o som do Trem Bala: {e}");
                    Vec::new()
                }
            }
        }
        SoundModel::Heartbeat => {
            let interval_ms = 700u64.saturating_sub((escalation as u64) * 100).max(300);
            vec![
                tone(90.0, Duration::from_millis(90)),
                silence(Duration::from_millis(90)),
                tone(70.0, Duration::from_millis(110)),
                silence(Duration::from_millis(interval_ms)),
            ]
        }
        SoundModel::Custom => vec![silence(Duration::from_millis(1))],
    }
}

enum AudioCommand {
    Play {
        model: SoundModel,
        volume_percent: u8,
        escalation: u32,
        custom_path: Option<PathBuf>,
    },
    Stop,
}

pub struct AlertAudio {
    tx: Sender<AudioCommand>,
}

impl AlertAudio {
    /// Sobe a thread dona do `OutputStream`. Se nenhum dispositivo de saída
    /// existir, os comandos são silenciosamente ignorados (o app não deve
    /// travar por falta de alto-falante).
    pub fn new() -> Self {
        let (tx, rx) = mpsc::channel::<AudioCommand>();

        std::thread::spawn(move || {
            let opened = OutputStream::try_default();
            let (_stream, handle) = match opened {
                Ok(pair) => pair,
                Err(e) => {
                    log::error!("falha ao abrir saída de áudio para alertas: {e}");
                    // drena o canal para não travar quem envia comandos.
                    while rx.recv().is_ok() {}
                    return;
                }
            };

            let mut current_sink: Option<Sink> = None;
            while let Ok(cmd) = rx.recv() {
                match cmd {
                    AudioCommand::Stop => {
                        if let Some(sink) = current_sink.take() {
                            sink.stop();
                        }
                    }
                    AudioCommand::Play {
                        model,
                        volume_percent,
                        escalation,
                        custom_path,
                    } => {
                        if let Some(sink) = current_sink.take() {
                            sink.stop();
                        }
                        let Ok(sink) = Sink::try_new(&handle) else {
                            continue;
                        };
                        let amplitude = volume_to_amplitude(volume_percent);

                        if model == SoundModel::Custom {
                            let Some(path) = custom_path else { continue };
                            let Ok(file) = std::fs::File::open(&path) else {
                                continue;
                            };
                            let Ok(decoded) = rodio::Decoder::new(std::io::BufReader::new(file))
                            else {
                                continue;
                            };
                            sink.append(
                                decoded
                                    .fade_in(Duration::from_millis(SOUND_FADE_IN_MS as u64))
                                    .amplify(amplitude),
                            );
                        } else {
                            for part in build_source(model, escalation) {
                                sink.append(part.amplify(amplitude));
                            }
                        }
                        current_sink = Some(sink);
                    }
                }
            }
        });

        Self { tx }
    }

    pub fn play(
        &self,
        model: SoundModel,
        volume_percent: u8,
        escalation: u32,
        custom_path: Option<PathBuf>,
    ) -> Result<(), AlertAudioError> {
        self.tx
            .send(AudioCommand::Play {
                model,
                volume_percent,
                escalation,
                custom_path,
            })
            .map_err(|_| {
                AlertAudioError::OutputDevice("thread de áudio de alerta encerrada".into())
            })
    }

    pub fn stop(&self) {
        let _ = self.tx.send(AudioCommand::Stop);
    }
}

impl Default for AlertAudio {
    fn default() -> Self {
        Self::new()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn trem_bala_usa_o_mesmo_id_do_frontend() {
        assert_eq!(
            serde_json::to_string(&SoundModel::VoiceTremBala).unwrap(),
            "\"voice_trem_bala\""
        );
    }

    #[test]
    fn trem_bala_decodifica_audivel_e_sem_clipping() {
        let mut parts = build_source(SoundModel::VoiceTremBala, 0);
        assert_eq!(parts.len(), 1);
        let source = parts.remove(0);
        let samples_per_second = source.sample_rate() as f32 * source.channels() as f32;
        let samples: Vec<f32> = source.collect();

        let seconds = samples.len() as f32 / samples_per_second;
        assert!((1.0..1.5).contains(&seconds), "duração: {seconds}s");

        let peak = samples.iter().fold(0f32, |max, s| max.max(s.abs()));
        // O pico original (11 ms) cai dentro do fade-in de segurança: ~0.79.
        assert!((0.7..=1.0).contains(&peak), "pico: {peak}");
    }
}
