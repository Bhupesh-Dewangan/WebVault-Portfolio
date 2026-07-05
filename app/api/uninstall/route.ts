import { NextResponse } from "next/server";
import {
  normalizeBrowser,
  normalizeOptionalEmail,
  parseFormRequest,
  sendSupportEmail,
} from "@/lib/resend";

export async function POST(request: Request) {
  const parsed = await parseFormRequest(request);
  if (parsed.kind !== "ok") {
    return parsed.response;
  }

  const { data } = parsed;
  const reasons = Array.isArray(data.reasons)
    ? data.reasons
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim().slice(0, 120))
        .filter(Boolean)
        .slice(0, 10)
    : [];

  const details =
    typeof data.details === "string" ? data.details.trim().slice(0, 1500) : "";

  if (reasons.length === 0 && details.length === 0) {
    return NextResponse.json(
      { error: "Please select at least one reason or leave a short note." },
      { status: 400 }
    );
  }

  const browser = normalizeBrowser(data.browser);

  const { email, valid } = normalizeOptionalEmail(data.email);
  if (!valid) {
    return NextResponse.json(
      { error: "Please enter a valid email address or leave the field blank." },
      { status: 400 }
    );
  }

  return sendSupportEmail({
    subject: `[WebVault Uninstall] ${browser}${
      reasons.length > 0 ? ` — ${reasons[0]}` : ""
    }`,
    heading: "WebVault Uninstall Survey",
    tone: "uninstall",
    badgeLabel: "Uninstall Survey",
    preheader: `${browser} · ${reasons[0] || details.slice(0, 90)}`,
    replyTo: email,
    rows: [{ label: "Browser", value: browser }],
    listSectionLabel: "Selected Reasons",
    listItems: reasons.length > 0 ? reasons : ["No reason checked"],
    bodyLabel: "Additional Notes",
    body: details || "No extra notes provided.",
  });
}
