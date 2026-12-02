import { useNavigate } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { createAssistantThread, readAssistantThreads, writeAssistantThreads } from "@/lib/assistant-store";
import { whatsappUrl } from "@/data/site";

export function FloatingActions() {
  const navigate = useNavigate();
  const startChat = () => {
    const thread = createAssistantThread();
    writeAssistantThreads([thread, ...readAssistantThreads()]);
    void navigate({ to: "/chat/$threadId", params: { threadId: thread.id } });
  };
  return (
    <div className="fixed bottom-4 right-4 z-[55] flex flex-col items-center gap-3">
      <a href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="grid h-12 w-12 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift transition hover:scale-105"><WhatsAppIcon className="h-6 w-6" /></a>
      <Button onClick={startChat} size="icon" aria-label="Ask the holiday assistant" title="Ask the holiday assistant" className="h-14 w-14 rounded-full shadow-lift"><MessageCircle className="h-6 w-6" /></Button>
    </div>
  );
}