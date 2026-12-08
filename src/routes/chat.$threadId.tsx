import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { DefaultChatTransport } from "ai";
import { useChat } from "@ai-sdk/react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Conversation, ConversationContent, ConversationEmptyState, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputFooter, PromptInputSubmit, PromptInputTextarea } from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Button } from "@/components/ui/button";
import assistantCompass from "@/assets/assistant-compass.png";
import { createAssistantThread, deleteAssistantThread, ensureAssistantThread, readAssistantThreads, saveAssistantMessages, type AssistantThread } from "@/lib/assistant-store";
import { pageMeta } from "@/lib/seo";

const quickQuestions = ["Best time to visit Maldives?", "What is ATOL protection?", "How do I enquire?", "Contact details"];

export const Route = createFileRoute("/chat/$threadId")({
  head: () => pageMeta({ title: "Holiday Assistant | Holiday Ventures", description: "Ask Holiday Ventures quick questions about destinations, packages, bookings and travel protection.", path: "/chat" }),
  component: ChatPage,
});

function ChatPage() {
  const { threadId } = Route.useParams();
  const navigate = useNavigate();
  const [threads, setThreads] = useState<AssistantThread[]>([]);
  const [activeThread, setActiveThread] = useState<AssistantThread | null>(null);

  useEffect(() => {
    const ensured = ensureAssistantThread(threadId);
    setThreads(ensured.threads);
    setActiveThread(ensured.thread);
  }, [threadId]);

  const newThread = () => {
    const thread = createAssistantThread();
    const next = [thread, ...readAssistantThreads()];
    localStorage.setItem("holiday-ventures-assistant-threads", JSON.stringify(next));
    setThreads(next);
    void navigate({ to: "/chat/$threadId", params: { threadId: thread.id } });
  };

  const removeThread = (id: string) => {
    const remaining = deleteAssistantThread(id);
    setThreads(remaining);
    if (id === threadId) {
      const next = remaining[0] ?? createAssistantThread();
      if (remaining.length === 0) localStorage.setItem("holiday-ventures-assistant-threads", JSON.stringify([next]));
      void navigate({ to: "/chat/$threadId", params: { threadId: next.id } });
    }
  };

  return (
    <section className="container-x min-h-screen pb-16 pt-28 md:pt-32" aria-labelledby="assistant-title">
      <div className="mb-6"><p className="eyebrow">Holiday Ventures</p><h1 id="assistant-title" className="mt-1 text-3xl text-primary">Ask our holiday assistant</h1></div>
      <div className="grid gap-5 md:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="flex max-h-[34rem] flex-col border-r-0 border-primary/10 pr-0 md:border-r md:pr-4" aria-label="Your conversations">
          <Button type="button" onClick={newThread} variant="forest" className="w-full justify-start gap-2"><Plus className="h-4 w-4" />New conversation</Button>
          <div className="mt-3 space-y-1 overflow-y-auto">
            {[...threads].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).map((thread) => (
              <div key={thread.id} className={`flex items-center gap-1 rounded-lg px-2 ${thread.id === threadId ? "bg-secondary" : "hover:bg-muted"}`}>
                <Link to="/chat/$threadId" params={{ threadId: thread.id }} className="min-w-0 flex-1 truncate py-3 text-left text-sm text-primary">{thread.title}</Link>
                <Button type="button" variant="ghost" size="icon" aria-label={`Delete ${thread.title}`} title="Delete conversation" onClick={() => removeThread(thread.id)} className="h-8 w-8 shrink-0 text-muted-foreground"><Trash2 className="h-4 w-4" /></Button>
              </div>
            ))}
          </div>
        </aside>
        <div className="flex min-h-[36rem] flex-col overflow-hidden rounded-xl border bg-card shadow-soft md:h-[min(72vh,720px)]">
          <div className="flex items-center gap-3 border-b px-4 py-3"><img src={assistantCompass} alt="Holiday Ventures compass assistant" width={36} height={36} className="h-9 w-9 rounded-full" /><div><p className="font-semibold text-primary">Holiday Ventures assistant</p><p className="text-xs text-muted-foreground">Quick answers for planning your trip</p></div></div>
          {activeThread ? <ChatWindow key={activeThread.id} thread={activeThread} /> : <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">Opening conversation…</div>}
        </div>
      </div>
    </section>
  );
}

function ChatWindow({ thread }: { thread: AssistantThread }) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { messages, sendMessage, status, stop } = useChat({
    id: thread.id,
    messages: thread.messages,
    transport: new DefaultChatTransport({ api: "/api/public/chat", body: { conversationId: thread.id } }),
    onError: () => toast.error("The assistant is unavailable. Please try again, enquire online or contact us on WhatsApp."),
    onFinish: () => window.requestAnimationFrame(() => textareaRef.current?.focus({ preventScroll: true })),
  });
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => { textareaRef.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => { saveAssistantMessages(thread.id, messages); }, [thread.id, messages, status]);
  useEffect(() => { if (!busy) textareaRef.current?.focus({ preventScroll: true }); }, [busy]);

  const submit = ({ text }: { text: string }) => {
    if (!text.trim() || busy) return;
    void sendMessage({ text: text.trim() }).catch(() => undefined);
    window.requestAnimationFrame(() => textareaRef.current?.focus({ preventScroll: true }));
  };

  return (
    <>
      <Conversation className="flex-1 overflow-y-auto">
        <ConversationContent className="gap-5 px-4 py-5">
          {messages.length === 0 ? (
            <ConversationEmptyState className="min-h-72">
              <div className="flex flex-col items-center gap-4 text-center">
                <img src={assistantCompass} alt="Holiday Ventures compass assistant" width={64} height={64} className="h-16 w-16" />
                <div><h2 className="font-display text-xl text-primary">Hello, how can we help plan your holiday?</h2><p className="mt-1 text-sm text-muted-foreground">Ask us about destinations, packages, bookings or ATOL protection.</p></div>
                <div className="flex flex-wrap justify-center gap-2">{quickQuestions.map((question) => <Button key={question} type="button" size="sm" variant="outline" onClick={() => submit({ text: question })}>{question}</Button>)}</div>
              </div>
            </ConversationEmptyState>
          ) : (
            messages.map((message) => (
              <Message key={message.id} from={message.role}>
                <MessageContent className="group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground">
                  {message.parts.map((part, index) => part.type === "text" ? <MessageResponse key={`${message.id}-${index}`} isAnimating={status === "streaming" && message.id === messages.at(-1)?.id}>{part.text}</MessageResponse> : null)}
                </MessageContent>
              </Message>
            ))
          )}
          {status === "submitted" && <div className="px-2"><Shimmer>Finding a helpful answer…</Shimmer></div>}
          {status === "streaming" && messages.at(-1)?.role === "user" && <div className="px-2"><Shimmer>Finding a helpful answer…</Shimmer></div>}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      <div className="border-t p-3">
        <PromptInput onSubmit={submit} className="rounded-lg border bg-background">
          <PromptInputTextarea ref={textareaRef} placeholder="Ask a holiday question…" aria-label="Your message" className="min-h-14" />
          <PromptInputFooter className="justify-end px-2 pb-2"><PromptInputSubmit status={status} onStop={stop} aria-label={busy ? "Stop response" : "Send message"} /></PromptInputFooter>
        </PromptInput>
        <p className="mt-2 text-center text-xs text-muted-foreground">For a tailored quote or booking help, <Link to="/enquire" className="text-accent underline">send an enquiry</Link>.</p>
      </div>
    </>
  );
}