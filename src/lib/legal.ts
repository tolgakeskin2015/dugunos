/**
 * Yasal metinlerin sürümü. Metinlerden biri anlamca değiştiğinde artırılır; onay kayıtları bu sürümle tutulur.
 * Metinler: src/content/yasal/index.ts
 */
export const LEGAL_VERSION = "2026-12-24";

/** consent_records.consent_type değerleri */
export const CONSENT = { kvkk: "kvkk_aydinlatma", terms: "kullanim_kosullari", business: "isletme_sozlesmesi", marketing: "ticari_ileti" } as const;
