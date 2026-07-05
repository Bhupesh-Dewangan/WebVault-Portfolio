import { NextResponse } from "next/server";
import { Resend } from "resend";

const DEFAULT_FROM_EMAIL = "WebVault Support <onboarding@resend.dev>";
const DEFAULT_TO_EMAIL = "bhupeshdewangan2004@gmail.com";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_BROWSERS = new Set(["Chrome", "Edge", "Firefox", "Opera", "Other"]);
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const requestLog = new Map<string, number[]>();

export type EmailTone = "bug" | "feature" | "support" | "general" | "uninstall";

interface TonePalette {
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  accent: string;
}

const TONE_STYLES: Record<EmailTone, TonePalette> = {
  bug: {
    badgeBg: "#fef2f2",
    badgeText: "#b91c1c",
    badgeBorder: "#fecaca",
    accent: "#dc2626",
  },
  feature: {
    badgeBg: "#eff6ff",
    badgeText: "#1d4ed8",
    badgeBorder: "#bfdbfe",
    accent: "#2563eb",
  },
  support: {
    badgeBg: "#eef2ff",
    badgeText: "#4338ca",
    badgeBorder: "#c7d2fe",
    accent: "#4f46e5",
  },
  general: {
    badgeBg: "#f4f4f5",
    badgeText: "#3f3f46",
    badgeBorder: "#e4e4e7",
    accent: "#52525b",
  },
  uninstall: {
    badgeBg: "#fffbeb",
    badgeText: "#b45309",
    badgeBorder: "#fde68a",
    accent: "#d97706",
  },
};

export interface EmailFieldRow {
  label: string;
  value: string;
}

export interface SendSupportEmailInput {
  subject: string;
  heading: string;
  tone?: EmailTone;
  badgeLabel?: string;
  preheader?: string;
  replyTo?: string;
  rows: EmailFieldRow[];
  listSectionLabel?: string;
  listItems?: string[];
  bodyLabel: string;
  body: string;
}

function formatSubmittedAt(date: Date): string {
  const formatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
  return `${formatted} IST`;
}

/** Escape special HTML characters before interpolating user input into email markup. */
export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Validate an optional user reply-to email address. */
export function normalizeOptionalEmail(raw: unknown): {
  email?: string;
  valid: boolean;
} {
  if (typeof raw !== "string" || raw.trim().length === 0) {
    return { valid: true };
  }
  const trimmed = raw.trim();
  if (trimmed.length > 254 || !EMAIL_REGEX.test(trimmed)) {
    return { valid: false };
  }
  return { email: trimmed, valid: true };
}

/** Normalize reported browser name against the supported UI options. */
export function normalizeBrowser(raw: unknown): string {
  const value = typeof raw === "string" ? raw.trim() : "";
  return ALLOWED_BROWSERS.has(value) ? value : "Chrome";
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (requestLog.get(ip) ?? []).filter((ts) => ts > cutoff);

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

/** Parse JSON body, drop bot honeypot submissions silently, and enforce rate limits. */
export async function parseFormRequest(request: Request): Promise<
  | { kind: "ok"; data: Record<string, unknown> }
  | { kind: "honeypot"; response: NextResponse }
  | { kind: "error"; response: NextResponse }
> {
  if (isRateLimited(getClientIp(request))) {
    return {
      kind: "error",
      response: NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes before retrying." },
        { status: 429 }
      ),
    };
  }

  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return {
      kind: "error",
      response: NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      ),
    };
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return {
      kind: "error",
      response: NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      ),
    };
  }

  const data = parsed as Record<string, unknown>;
  if (typeof data.website === "string" && data.website.trim().length > 0) {
    // Acknowledge bots without actually sending email
    return {
      kind: "honeypot",
      response: NextResponse.json({ ok: true }),
    };
  }

  return { kind: "ok", data };
}

/** Send a formatted notification email to the WebVault support inbox via Resend. */
export async function sendSupportEmail({
  subject,
  heading,
  tone = "general",
  badgeLabel,
  preheader,
  replyTo,
  rows,
  listSectionLabel,
  listItems,
  bodyLabel,
  body,
}: SendSupportEmailInput): Promise<NextResponse> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured yet (RESEND_API_KEY is missing).",
        code: "EMAIL_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const palette = TONE_STYLES[tone] ?? TONE_STYLES.general;
  const submittedAt = formatSubmittedAt(new Date());

  const metaRows = [
    ...rows,
    ...(replyTo ? [{ label: "Reply-To", value: replyTo }] : []),
    { label: "Submitted", value: submittedAt },
  ];

  const htmlRows = metaRows
    .map((row, idx) => {
      const borderBottom =
        idx < metaRows.length - 1 ? "border-bottom:1px solid #e4e4e7;" : "";
      const isEmailRow = row.label === "Reply-To";
      const cellValue = isEmailRow
        ? `<a href="mailto:${escapeHtml(row.value)}" style="color:#2563eb;text-decoration:none;">${escapeHtml(
            row.value
          )}</a>`
        : escapeHtml(row.value);

      return `<tr>
        <td style="padding:9px 14px;font-size:12px;font-weight:500;color:#71717a;width:120px;vertical-align:top;${borderBottom}">${escapeHtml(
          row.label
        )}</td>
        <td style="padding:9px 14px;font-size:13px;color:#18181b;vertical-align:top;${borderBottom}">${cellValue}</td>
      </tr>`;
    })
    .join("");

  const cleanListItems = (listItems ?? []).filter((item) => item.trim().length > 0);
  const listHtml =
    cleanListItems.length > 0
      ? `<div style="margin-top:20px;">
          <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:#71717a;margin-bottom:8px;">${escapeHtml(
            listSectionLabel || "Selected Reasons"
          )}</div>
          <div>
            ${cleanListItems
              .map(
                (item) =>
                  `<div style="display:inline-block;margin:0 6px 6px 0;padding:5px 10px;border-radius:6px;border:1px solid #e4e4e7;background:#fafafa;font-size:12px;font-weight:500;color:#27272a;">&#8226;&nbsp;${escapeHtml(
                    item
                  )}</div>`
              )
              .join("")}
          </div>
        </div>`
      : "";

  const replyCtaHtml = replyTo
    ? `<div style="margin-top:22px;">
        <a href="mailto:${escapeHtml(replyTo)}?subject=${encodeURIComponent(
          `Re: ${subject}`
        )}" style="display:inline-block;padding:10px 16px;border-radius:6px;background:#18181b;color:#ffffff;font-size:13px;font-weight:600;text-decoration:none;">Reply to ${escapeHtml(
          replyTo
        )}</a>
      </div>`
    : "";

  const preheaderHtml = preheader
    ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;mso-hide:all;">${escapeHtml(
        preheader
      )}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>`
    : "";

  const pillHtml = badgeLabel
    ? `<span style="display:inline-block;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:600;background:${palette.badgeBg};color:${palette.badgeText};border:1px solid ${palette.badgeBorder};">${escapeHtml(
        badgeLabel
      )}</span>`
    : "";

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;">
    ${preheaderHtml}
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#f4f4f5;padding:28px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #e4e4e7;border-radius:8px;overflow:hidden;">
            <tr>
              <td style="padding:16px 24px;border-bottom:1px solid #e4e4e7;background:#ffffff;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td style="font-size:14px;font-weight:700;letter-spacing:-0.01em;color:#18181b;">
                      WebVault <span style="font-weight:400;color:#71717a;">· Support Inbox</span>
                    </td>
                    <td align="right">${pillHtml}</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;">
                <h1 style="margin:0 0 18px;font-size:18px;font-weight:600;line-height:1.35;color:#18181b;">${escapeHtml(
                  heading
                )}</h1>

                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;border:1px solid #e4e4e7;border-radius:6px;background:#fafafa;">
                  <tbody>${htmlRows}</tbody>
                </table>

                ${listHtml}

                <div style="margin-top:20px;">
                  <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:#71717a;margin-bottom:8px;">${escapeHtml(
                    bodyLabel
                  )}</div>
                  <div style="padding:16px 18px;border:1px solid #e4e4e7;border-left:3px solid ${palette.accent};border-radius:6px;background:#ffffff;font-size:14px;line-height:1.65;color:#18181b;white-space:pre-wrap;">${escapeHtml(
                    body
                  )}</div>
                </div>

                ${replyCtaHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:14px 24px;border-top:1px solid #e4e4e7;background:#fafafa;font-size:11px;color:#71717a;">
                Sent automatically from WebVault Portfolio · No account passwords or vault state included.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const textLines = [
    heading,
    "",
    ...metaRows.map((row) => `${row.label}: ${row.value}`),
    ...(cleanListItems.length > 0
      ? ["", `${listSectionLabel || "Selected Reasons"}:`, ...cleanListItems.map((i) => `- ${i}`)]
      : []),
    "",
    `${bodyLabel}:`,
    body,
  ];

  try {
    const { data, error } = await resend.emails.send({
      from,
      to,
      subject,
      ...(replyTo ? { replyTo } : {}),
      html,
      text: textLines.join("\n"),
    });

    if (error) {
      console.error("[Resend error]", error);
      return NextResponse.json(
        { error: "Unable to deliver email right now. Please try again shortly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error("[Resend exception]", err);
    return NextResponse.json(
      { error: "Unexpected error while sending email." },
      { status: 500 }
    );
  }
}
