import { z } from "zod";

export const CONFIG_VERSION = 1;

export const VisualModelSchema = z.enum([
  "border_pulse",
  "screen_flash",
  "corner_banner",
  "vignette",
  "screen_dim",
  "shake_frame",
  "giant_text",
  "angry_pet",
]);
export type VisualModel = z.infer<typeof VisualModelSchema>;

export const SoundModelSchema = z.enum([
  "soft_chime",
  "beep",
  "double_beep",
  "siren",
  "static_burst",
  "voice_ptbr",
  "voice_trem_bala",
  "heartbeat",
  "custom",
]);
export type SoundModel = z.infer<typeof SoundModelSchema>;

export interface VisualModelProps {
  intensity: 1 | 2 | 3 | 4 | 5;
  escalation: number;
  color: string;
  reducedMotion: boolean;
  /** true = renderização em miniatura (grid de escolha), não o overlay real. */
  preview?: boolean;
}

export const DetectionConfigSchema = z.object({
  warnThreshold: z.number().min(0).max(100).default(62),
  criticalThreshold: z.number().min(0).max(100).default(80),
  hysteresis: z.number().min(0).max(100).default(8),
  sustainWindowMs: z.number().min(0).max(15000).default(2000),
  occupancyRatio: z.number().min(0.05).max(1).default(0.35),
  releaseMs: z.number().min(0).default(1200),
  cooldownMs: z.number().min(0).default(4000),
  criticalHoldMs: z.number().min(0).default(3000),
  voiceGateOffsetDb: z.number().min(0).max(100).default(12),
  aWeighting: z.boolean().default(true),
  inputGain: z.number().min(0.25).max(10).default(1.0),
  antiFatigue: z.boolean().default(true),
  antiFatigueCount: z.number().min(1).default(5),
});
export type DetectionConfig = z.infer<typeof DetectionConfigSchema>;

export const VisualConfigSchema = z.object({
  enabled: z.boolean().default(true),
  model: VisualModelSchema.default("border_pulse"),
  color: z.string().default("#F85149"),
  opacity: z.number().min(0).max(0.7).default(0.55),
  thicknessPx: z.number().min(4).max(48).default(16),
  flashHz: z.number().min(0).max(3).default(2),
  corner: z.enum(["tl", "tr", "bl", "br"]).default("tr"),
  customText: z.string().default("FALA BAIXO"),
  monitor: z.union([z.literal("primary"), z.literal("all"), z.number()]).default("primary"),
  reducedMotion: z.boolean().default(false),
  fallbackWhenBlocked: z
    .enum(["system_notification", "sound_only", "flash_taskbar", "none"])
    .default("system_notification"),
});
export type VisualConfig = z.infer<typeof VisualConfigSchema>;

export const SoundConfigSchema = z.object({
  enabled: z.boolean().default(true),
  model: SoundModelSchema.default("double_beep"),
  volume: z.number().min(0).max(100).default(50),
  customPath: z.string().nullable().default(null),
  outputDevice: z.string().nullable().default(null),
  loopWhileOverThreshold: z.boolean().default(false),
  loopIntervalMs: z.number().default(2500),
});
export type SoundConfig = z.infer<typeof SoundConfigSchema>;

export const ProfileSchema = z.object({
  id: z.string(),
  name: z.string(),
  intensity: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
  detection: DetectionConfigSchema,
  visual: VisualConfigSchema,
  sound: SoundConfigSchema,
});
export type Profile = z.infer<typeof ProfileSchema>;

export const ScheduleRuleSchema = z.object({
  id: z.string(),
  enabled: z.boolean(),
  days: z.array(z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5), z.literal(6)])),
  startTime: z.string(),
  endTime: z.string(),
  profileId: z.string(),
});
export type ScheduleRule = z.infer<typeof ScheduleRuleSchema>;

export const CustomSoundEntrySchema = z.object({
  id: z.string(),
  name: z.string(),
  filename: z.string(),
  path: z.string(),
  createdAt: z.string(),
});
export type CustomSoundEntry = z.infer<typeof CustomSoundEntrySchema>;

export const AppConfigSchema = z.object({
  version: z.number().default(CONFIG_VERSION),
  locale: z.enum(["pt-BR", "en-US"]).default("pt-BR"),
  theme: z.enum(["system", "dark", "light", "oled", "midnight"]).default("dark"),
  monitoringEnabled: z.boolean().default(true),
  activeProfileId: z.string().default("madrugada"),
  profiles: z.array(ProfileSchema),
  schedule: z.object({
    enabled: z.boolean(),
    rules: z.array(ScheduleRuleSchema),
    outsideSchedule: z.enum(["pause", "keep"]),
  }),
  audio: z.object({
    inputDeviceId: z.string().nullable(),
    autoFollowDefaultDevice: z.boolean(),
    calibration: z.object({
      floorDb: z.number(),
      ceilDb: z.number(),
      calibratedAt: z.string().nullable(),
      deviceName: z.string().nullable(),
    }),
    customSounds: z.array(CustomSoundEntrySchema).default([]),
  }),
  startup: z.object({
    launchAtLogin: z.boolean(),
    startMinimized: z.boolean(),
    startMonitoring: z.boolean(),
  }),
  shortcuts: z.object({
    togglePause: z.string().nullable().default("CommandOrControl+Shift+M"),
    snooze10min: z.string().nullable().default("CommandOrControl+Shift+S"),
    panicStop: z.string().nullable().default("CommandOrControl+Shift+Escape"),
    showFloatingToast: z.boolean().default(true),
  }),
  stats: z.object({
    enabled: z.boolean(),
    retentionDays: z.number(),
  }),
  onboardingCompleted: z.boolean().default(false),
  firstRunAt: z.string(),
});
export type AppConfig = z.infer<typeof AppConfigSchema>;

export type DeepPartial<T> = T extends object
  ? { [K in keyof T]?: DeepPartial<T[K]> }
  : T;
