export interface AynaAttributionPlugin {
  /** Whether the TikTok App Events SDK started, and its version. */
  status(): Promise<{ initialized: boolean; sdkVersion: string }>;
}

export declare const AynaAttribution: AynaAttributionPlugin;
