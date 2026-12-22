import { SocialHeader } from "@/components/social/tabs";
import { Studio } from "@/components/social/studio";
import { whenLabel } from "@/components/social/post-card";
import { dateToTrLocal, nextFreeSlot } from "@/lib/social";
import { requireAdmin } from "@/server/authz";
import { getSocialSettings, takenSlots } from "@/server/social";

export const metadata = { title: "Stüdyo | Sosyal Medya Merkezi" };
export const dynamic = "force-dynamic";

export default async function SocialStudioPage() {
  await requireAdmin("admin.social.manage");
  const [settings, taken] = await Promise.all([getSocialSettings(), takenSlots()]);
  const now = new Date();
  const next = nextFreeSlot(settings.slots, taken, now);
  return (
    <div className="mx-auto max-w-[1500px] space-y-6">
      <SocialHeader active="/yeni" />
      <Studio nextSlot={next ? whenLabel(next) : null} defaultAt={dateToTrLocal(next ?? now)} minAt={dateToTrLocal(now)} />
    </div>
  );
}
