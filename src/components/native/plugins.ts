"use client";
import { registerPlugin, type PluginListenerHandle } from "@capacitor/core";

/**
 * Telefon uygulamasının içindeki eklentiler (mobil/package.json ile aynı adlar). Paketleri siteye eklemek yerine yalnızca
 * kullanılan yöntemler burada tanımlanır; karşılıkları uygulamanın kendi kodundadır.
 */
type Permission = { receive: "prompt" | "prompt-with-rationale" | "granted" | "denied" };

export const Messaging = registerPlugin<{
  checkPermissions(): Promise<Permission>;
  requestPermissions(): Promise<Permission>;
  getToken(): Promise<{ token: string }>;
  createChannel(o: { id: string; name: string; description?: string; importance?: number }): Promise<void>;
  removeAllDeliveredNotifications(): Promise<void>;
  addListener(event: "tokenReceived", fn: (e: { token: string }) => void): Promise<PluginListenerHandle>;
  addListener(event: "notificationReceived", fn: (e: { notification: { title?: string; body?: string; data?: unknown } }) => void): Promise<PluginListenerHandle>;
  addListener(event: "notificationActionPerformed", fn: (e: { notification: { data?: unknown } }) => void): Promise<PluginListenerHandle>;
}>("FirebaseMessaging");

export const App = registerPlugin<{
  minimizeApp(): Promise<void>;
  addListener(event: "backButton", fn: (e: { canGoBack: boolean }) => void): Promise<PluginListenerHandle>;
}>("App");

export const Preferences = registerPlugin<{ get(o: { key: string }): Promise<{ value: string | null }>; set(o: { key: string; value: string }): Promise<void>; remove(o: { key: string }): Promise<void> }>("Preferences");
export const Filesystem = registerPlugin<{ writeFile(o: { path: string; data: string; directory: "CACHE"; recursive?: boolean }): Promise<{ uri: string }> }>("Filesystem");
export const Share = registerPlugin<{ share(o: { title?: string; text?: string; url?: string; files?: string[] }): Promise<unknown> }>("Share");

/** Uygulamaya özel eklenti: mobil/android/…/DugunPlugin.java ve mobil/ios/App/App/DugunPlugin.swift */
export const Dugun = registerPlugin<{
  pickContacts(): Promise<{ contacts: { name: string; phone: string | null }[] }>;
  print(o: { title: string }): Promise<void>;
  pushConfigured(): Promise<{ value: boolean }>;
}>("Dugun");
