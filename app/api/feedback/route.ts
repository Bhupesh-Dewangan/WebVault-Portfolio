import { NextResponse } from "next/server";
import {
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
  const topicId = typeof data.topic === "string" ? data.topic : "general";
  const topicLabel = TOPIC_LABELS[topicId] ?? TOPIC_LABELS.general;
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
    heading: `New ${topicLabel} from WebVault Portfolio`,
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
