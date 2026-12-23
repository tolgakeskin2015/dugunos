import { getSupportSettings } from "@/server/support/settings";
import { SupportLauncher } from "./launcher";

/** Destek sohbeti düğmesi. Yönetim → Destek Hattı → Ayarlar'dan açılıp kapatılır. */
export async function SupportWidget() {
  const { chat } = await getSupportSettings();
  return chat ? <SupportLauncher /> : null;
}
