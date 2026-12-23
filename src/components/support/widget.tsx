import { connection } from "next/server";
import { getSupportSettings } from "@/server/support/settings";
import { SupportLauncher } from "./launcher";

/** Destek sohbeti düğmesi. Yönetim → Destek Hattı → Ayarlar'dan açılıp kapatılır. */
export async function SupportWidget() {
  // Ayar derleme anında sabitlenmesin (derlemede veritabanı da yoktur)
  await connection();
  // Ayar okunamazsa sayfa bozulmaz, yalnızca düğme görünmez
  const chat = await getSupportSettings().then((v) => v.chat, () => false);
  return chat ? <SupportLauncher /> : null;
}
