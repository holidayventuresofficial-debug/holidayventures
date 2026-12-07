import {
  GatewayError,
  PaymentRequiredError,
  PermissionDeniedError,
  RateLimitError,
  streamResponse,
  type ResponsesInputItem,
} from "@lovable.dev/ai-gateway";
import { createUIMessageStream, createUIMessageStreamResponse } from "ai";
import { z } from "zod";
import { assistantInstructions } from "@/data/assistant-context";

const textPartSchema = z.object({ type: z.string(), text: z.string().optional() }).passthrough();
const messageSchema = z.object({
  id: z.string().optional(),
  role: z.enum(["user", "assistant"]),
  parts: z.array(textPartSchema).max(80),
}).passthrough();
const bodySchema = z.object({
  conversationId: z.string().trim().min(1).max(100),
  messages: z.array(messageSchema).min(1).max(40),
});

function safeErrorMessage(error: unknown) {
  if (error instanceof PaymentRequiredError) return "The assistant is taking a short break. Please use the enquiry form or WhatsApp for help.";
  if (error instanceof RateLimitError) return "The assistant is busy. Please try again in a moment.";
  if (error instanceof PermissionDeniedError) return "The assistant is unavailable right now. Please contact our travel team.";
  return "I couldn't complete that reply just now. Please try again or send us an enquiry.";
}

function asResponsesInput(messages: z.infer<typeof bodySchema>["messages"]): ResponsesInputItem[] {
  const input: ResponsesInputItem[] = [];
  for (const message of messages) {
    const text = message.parts.filter((part) => part.type === "text").map((part) => part.text ?? "").join("").trim();
    if (!text) continue;
    if (message.role === "assistant") input.push({ role: "assistant", content: text });
    else input.push({ role: "user", content: text });
  }
  return input;
}

export async function handleAssistantChat(request: Request) {
  const origin = request.headers.get("origin");
  try {
    if (!origin || new URL(origin).origin !== new URL(request.url).origin) {
      return Response.json({ message: "This assistant request could not be verified." }, { status: 403 });
    }
  } catch {
    return Response.json({ message: "This assistant request could not be verified." }, { status: 403 });
  }
  let gatewayStream: Awaited<ReturnType<typeof streamResponse>>;
  try {
    const raw = await request.text();
    if (raw.length > 100_000) return Response.json({ message: "This message is too long. Please shorten it and try again." }, { status: 413 });
    const parsedJson: unknown = JSON.parse(raw);
    const parsed = bodySchema.safeParse(parsedJson);
    if (!parsed.success) return Response.json({ message: "Please send a valid assistant message." }, { status: 400 });
    const input = asResponsesInput(parsed.data.messages);
    if (!input.some((item) => "role" in item && item.role === "user")) {
      return Response.json({ message: "Please ask a question to get started." }, { status: 400 });
    }
    gatewayStream = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions: assistantInstructions,
      input,
      reasoning: { effort: "low" },
    }, { signal: request.signal, runId: crypto.randomUUID() });
  } catch (error) {
    if (error instanceof SyntaxError) return Response.json({ message: "Please send a valid assistant message." }, { status: 400 });
    if (error instanceof GatewayError) console.error("Holiday assistant request failed", error.code, error.ids?.runId);
    return Response.json({ message: safeErrorMessage(error) }, { status: error instanceof PaymentRequiredError ? 402 : error instanceof RateLimitError ? 429 : 503 });
  }

  const textId = crypto.randomUUID();
  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      writer.write({ type: "text-start", id: textId });
      try {
        for await (const event of gatewayStream) {
          if (event.type === "response.output_text.delta" || event.type === "response.refusal.delta") {
            writer.write({ type: "text-delta", id: textId, delta: event.delta });
          } else if (event.type === "response.incomplete") {
            writer.write({ type: "error", errorText: "The assistant could not finish this reply. Please try again or contact our travel team." });
          }
        }
      } catch (error) {
        if (error instanceof GatewayError) console.error("Holiday assistant stream failed", error.code, gatewayStream.runId);
        writer.write({ type: "error", errorText: safeErrorMessage(error) });
      } finally {
        writer.write({ type: "text-end", id: textId });
      }
    },
    onError: safeErrorMessage,
  });
  const headers = new Headers({ "Cache-Control": "no-store" });
  if (gatewayStream.runId) headers.set("X-Lovable-AIG-Run-ID", gatewayStream.runId);
  return createUIMessageStreamResponse({ stream, headers });
}