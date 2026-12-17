import { NotificationsList } from "@/components/account/notifications-list";
import { requireViewer } from "@/server/authz";

export const metadata = { title: "Bildirimler" };

export default async function Page() {
  const v = await requireViewer("/yonetim/bildirimler");
  return <NotificationsList userId={v.id} />;
}
