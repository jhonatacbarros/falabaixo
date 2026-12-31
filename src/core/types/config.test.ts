import { describe, it, expect } from "vitest";
import {
  AppConfigSchema,
  DetectionConfigSchema,
  VisualConfigSchema,
  SoundConfigSchema,
  ProfileSchema,
  CustomSoundEntrySchema,
  CONFIG_VERSION,
} from "./config";

describe("AppConfig Zod Schemas", () => {
  it("validates detection defaults and limits", () => {
    const parsed = DetectionConfigSchema.parse({});
    expect(parsed.warnThreshold).toBe(62);
    expect(parsed.criticalThreshold).toBe(80);
    expect(parsed.hysteresis).toBe(8);
    expect(parsed.sustainWindowMs).toBe(2000);
    expect(parsed.voiceGateOffsetDb).toBe(12);
  });

  it("rejects invalid detection values", () => {
    expect(() => DetectionConfigSchema.parse({ warnThreshold: -5 })).toThrow();
    expect(() => DetectionConfigSchema.parse({ warnThreshold: 105 })).toThrow();
    expect(() => DetectionConfigSchema.parse({ occupancyRatio: 0 })).toThrow();
  });

  it("validates visual config defaults", () => {
    const visual = VisualConfigSchema.parse({});
    expect(visual.model).toBe("border_pulse");
    expect(visual.enabled).toBe(true);
    expect(visual.opacity).toBe(0.55);
  });

  it("validates sound config defaults and models", () => {
    const sound = SoundConfigSchema.parse({});
    expect(sound.model).toBe("double_beep");
    expect(sound.volume).toBe(50);
    expect(sound.customPath).toBeNull();
    expect(SoundConfigSchema.parse({ model: "voice_trem_bala" }).model).toBe("voice_trem_bala");
  });

  it("validates custom sound entry schema", () => {
    const entry = CustomSoundEntrySchema.parse({
      id: "snd_123",
      name: "Buzina Gamer",
      filename: "horn.mp3",
      path: "/Users/test/horn.mp3",
      createdAt: "2026-08-13T00:00:00Z",
    });
    expect(entry.id).toBe("snd_123");
    expect(entry.name).toBe("Buzina Gamer");
    expect(entry.createdAt).toBe("2026-08-13T00:00:00Z");
  });

  it("validates complete Profile schema", () => {
    const profile = ProfileSchema.parse({
      id: "night",
      name: "Madrugada",
      intensity: 2,
      detection: {},
      visual: {},
      sound: {},
    });
    expect(profile.name).toBe("Madrugada");
    expect(profile.intensity).toBe(2);
    expect(profile.detection.warnThreshold).toBe(62);
  });

  it("validates full AppConfig schema", () => {
    const full = AppConfigSchema.parse({
      version: CONFIG_VERSION,
      locale: "pt-BR",
      theme: "dark",
      monitoringEnabled: true,
      activeProfileId: "default",
      profiles: [
        {
          id: "default",
          name: "Padrão",
          intensity: 3,
          detection: {},
          visual: {},
          sound: {},
        },
      ],
      schedule: {
        enabled: false,
        rules: [],
        outsideSchedule: "keep",
      },
      shortcuts: {
        togglePause: "CommandOrControl+Shift+M",
        snooze10min: "CommandOrControl+Shift+S",
        panicStop: "CommandOrControl+Shift+Escape",
        showFloatingToast: true,
      },
      audio: {
        inputDeviceId: null,
        autoFollowDefaultDevice: true,
        calibration: {
          floorDb: -60,
          ceilDb: -6,
          calibratedAt: null,
          deviceName: null,
        },
        customSounds: [],
      },
      startup: {
        launchAtLogin: false,
        startMinimized: false,
        startMonitoring: true,
      },
      stats: {
        enabled: true,
        retentionDays: 30,
      },
      onboardingCompleted: true,
      firstRunAt: "2026-08-13T00:00:00Z",
    });

    expect(full.version).toBe(1);
    expect(full.profiles).toHaveLength(1);
    expect(full.shortcuts.togglePause).toBe("CommandOrControl+Shift+M");
    expect(full.audio.calibration.floorDb).toBe(-60);
  });
});
