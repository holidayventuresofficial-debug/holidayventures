import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { z } from "zod";
import { assistantInstructions } from "@/data/assistant-context";
import { createLovableAiGatewayRunIdFetch, getLovableAiGatewayRunId, withLovableAiGatewayRunIdHeader } from "./ai/run-id.ts";

const requestSchema = z.object({
  conversationId: z.string().trim().min(1).max(100),
  messages: z.array(z.unknown()).min(1).max(40),
});

export async function handleAssistantChat(request: Request) {
  try {
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) return Response.json({ message: "The holiday assistant is not configured yet." }, { status: 503 });
    const parsed = requestSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ message: "Please send a valid assistant message." }, { status: 400 });
    const messages = parsed.data.messages as UIMessage[];
    const modelMessages = await convertToModelMessages(messages);
    const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(request));
    const provider = createOpenAI({
      baseURL: "https://ai.gateway.lovable.dev/v1",
      apiKey,
      headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
      fetch: runIdFetch.fetch,
    });
    const result = streamText({
      model: provider.responses("openai/gpt-6-astra"),
      instructions: assistantInstructions,
      messages: modelMessages,
      abortSignal: request.signal,
      providerOptions: {
        openai: {
          forceReasoning: true,
          reasoningEffort: "low",
          reasoningSummary: "auto",
          store: false,
          include: ["reasoning.encrypted_content"],
        },
      },
    });
    return await withLovableAiGatewayRunIdHeader(
      result.toUIMessageStreamResponse({ originalMessages: messages, sendReasoning: true, onFinish: () => undefined }),
      runIdFetch,
    );
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") return new Response(null, { status: 499 });
    const status = typeof error === "object" && error !== null && "status" in error && typeof error.status === "number" ? error.status : 500;
    const message = status === 402 ? "AI credits are currently unavailable. Please use the enquiry form or WhatsApp." : status === 429 ? "The assistant is busy. Please try again in a moment." : "The holiday assistant is unavailable right now. Please use the enquiry form or WhatsApp.";
    return Response.json({ message }, { status: status >= 400 && status < 600 ? status : 500 });
  }
}
