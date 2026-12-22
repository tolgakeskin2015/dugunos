import { ModuleHeader } from "@/components/panel/module-tabs";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { MAILBOX } from "@/lib/mail-center";

export function MailHeader({ back }: { back?: boolean }) {
  return (
    <ModuleHeader icon="Mail" title="E-posta Merkezi" text={`${MAILBOX} adresine gelen ve bu adresten giden e-postalar`}>
      {back ? (
        <ButtonLink href="/yonetim/e-posta" variant="outline"><Icon name="ChevronLeft" className="size-4" /> Gelen kutusu</ButtonLink>
      ) : (
        <>
          <ButtonLink href="/yonetim/e-posta/ayarlar" variant="outline"><Icon name="Settings" className="size-4" /> Ayarlar</ButtonLink>
          <ButtonLink href="/yonetim/e-posta/yeni"><Icon name="PenLine" className="size-4" /> Yeni e-posta</ButtonLink>
        </>
      )}
    </ModuleHeader>
  );
}
