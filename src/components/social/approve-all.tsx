"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { approveAllSocialPosts } from "@/server/actions/social";

/** Bekleyen taslakların hepsini sıraya koyar; ilk dokunuş yalnızca sorar. */
export function ApproveAll({ count }: { count: number }) {
  const [ask, setAsk] = useState(false);
  return (
    <ActionForm action={approveAllSocialPosts} className="space-y-3">
      <FormAlert />
      {count > 0 &&
        (ask ? (
          <div key="onay" className="flex flex-wrap items-center gap-2">
            <SubmitButton pendingText="Sıraya konuyor…">Evet, {count} gönderiyi sıraya koy</SubmitButton>
            <Button type="button" variant="ghost" onClick={() => setAsk(false)}>Vazgeç</Button>
          </div>
        ) : (
          <Button key="sor" type="button" onClick={() => setAsk(true)}><Icon name="CalendarCheck" className="size-4" /> Hepsini sıraya koy</Button>
        ))}
    </ActionForm>
  );
}
