import { NextResponse } from "next/server";
import {
  type EmailTone,
  normalizeBrowser,
  normalizeOptionalEmail,
  parseFormRequest,
  sendSupportEmail,
} from "@/lib/resend";

const TOPIC_LABELS: Record<string, string> = {
  bug: "Bug Report",
  feature: "Feature Request",
  support: "Support Question",
  general: "General Feedback",
};

export async function POST(request: Request) {
  const parsed = await parseFormRequest(request);
  if (parsed.kind !== "ok") {
    return parsed.response;
  }

  const { data } = parsed;
  const rawTopic = typeof data.topic === "string" ? data.topic : "general";
  const topicId: EmailTone =
    rawTopic in TOPIC_LABELS ? (rawTopic as EmailTone) : "general";
  const topicLabel = TOPIC_LABELS[topicId];
  const browser = normalizeBrowser(data.browser);

  const { email, valid } = normalizeOptionalEmail(data.email);
  if (!valid) {
    return NextResponse.json(
      { error: "Please enter a valid email address or leave the field blank." },
      { status: 400 }
    );
  }

  const subjectInput =
    typeof data.subject === "string" ? data.subject.trim().slice(0, 120) : "";
  const message =
    typeof data.message === "string" ? data.message.trim().slice(0, 2000) : "";

  if (message.length < 10) {
    return NextResponse.json(
      { error: "Please enter at least 10 characters describing your feedback." },
      { status: 400 }
    );
  }

  const emailSubject = `[WebVault ${topicLabel}] ${subjectInput || browser}`;

  return sendSupportEmail({
    subject: emailSubject,
    heading: subjectInput || `${topicLabel} from WebVault Portfolio`,
    tone: topicId,
    badgeLabel: topicLabel,
    preheader: `${browser} · ${message.slice(0, 90)}`,
    replyTo: email,
    rows: [
      { label: "Topic", value: topicLabel },
      { label: "Browser", value: browser },
      ...(subjectInput ? [{ label: "Summary", value: subjectInput }] : []),
    ],
    bodyLabel: "Details",
    body: message,
  });
}
