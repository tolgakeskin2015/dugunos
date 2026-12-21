import { redirect } from "next/navigation";

/**
 * Sanal deneme (görüntü üreten yapay zekâ) ücretli bir servis gerektirdiği için şu an kapalıdır.
 * Eski bağlantılar prova takvimine yönlendirilir; gerçek mağazada prova randevuları orada planlanır.
 */
export default function Page() {
  redirect("/panel/provalar");
}
