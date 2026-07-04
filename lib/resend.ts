import { NextResponse } from "next/server";
import { Resend } from "resend";

const DEFAULT_FROM_EMAIL = "WebVault Support <onboarding@resend.dev>";
const DEFAULT_TO_EMAIL = "bhupeshdewangan2004@gmail.com";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_BROWSERS = new Set(["Chrome", "Edge", "Firefox", "Opera", "Other"]);
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const requestLog = new Map<string, number[]>();

export interface EmailFieldRow {
  label: string;
  value: string;
}

export interface SendSupportEmailInput {
  subject: string;
  heading: string;
  replyTo?: string;
  rows: EmailFieldRow[];
  bodyLabel: string;
  body: string;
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
  replyTo,
  rows,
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
  const submittedAt = new Date().toISOString();

  const metaRows = [
    ...rows,
    ...(replyTo ? [{ label: "Reply-To", value: replyTo }] : []),
    { label: "Submitted", value: submittedAt },
  ];

  const htmlRows = metaRows
    .map(
      (row) =>
        `<tr>
          <td style="padding:8px 12px;font-size:13px;color:#52525b;border-bottom:1px solid #e4e4e7;width:130px;vertical-align:top;">${escapeHtml(
            row.label
          )}</td>
          <td style="padding:8px 12px;font-size:13px;color:#18181b;border-bottom:1px solid #e4e4e7;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${escapeHtml(
            row.value
          )}</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#18181b;">
      <h2 style="margin:0 0 16px;font-size:18px;font-weight:600;">${escapeHtml(
        heading
      )}</h2>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e4e4e7;border-radius:6px;overflow:hidden;background:#fafafa;">
        <tbody>${htmlRows}</tbody>
      </table>
      <div style="margin-top:20px;">
        <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.04em;color:#71717a;margin-bottom:8px;">${escapeHtml(
          bodyLabel
        )}</div>
        <div style="padding:14px 16px;border:1px solid #e4e4e7;border-radius:6px;background:#ffffff;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(
          body
        )}</div>
      </div>
    </div>
  `.trim();

  const textLines = [
    heading,
    "",
    ...metaRows.map((row) => `${row.label}: ${row.value}`),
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
