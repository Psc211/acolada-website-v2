import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

// Rate limiter ușor în memorie (per instanță serverless)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minute
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Datele trimise nu sunt într-un format JSON valid.",
      },
      { status: 400 }
    );
  }

  if (rawBody === null || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Format invalid al cererii de ofertă.",
      },
      { status: 400 }
    );
  }

  const body = rawBody as Record<string, unknown>;

  try {
    // 1. Verificare honeypot anti-spam (dacă un bot completează câmpul ascuns, ignorăm silențios)
    const honeypot = cleanString(body.website, 200);
    if (honeypot) {
      return NextResponse.json({
        ok: true,
        mode: "email_sent",
        message:
          "Cererea ta a fost trimisă către magazinul Acolada! Revenim către tine cât mai repede.",
      });
    }

    // 2. Verificare timp minim de completare (oprește trimiterile automate instant)
    if (typeof body.formLoadedAt === "number" && Number.isFinite(body.formLoadedAt)) {
      const elapsedMs = Date.now() - body.formLoadedAt;
      if (elapsedMs >= 0 && elapsedMs < 1500) {
        return NextResponse.json(
          {
            ok: false,
            error: "Te rugăm să aștepți o secundă și să încerci din nou.",
          },
          { status: 429 }
        );
      }
    }

    // 3. Rate limiting simplu per IP
    const clientIp = getClientIp(request);
    if (clientIp !== "unknown" && isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Ai trimis prea multe cereri într-un timp scurt. Te rugăm să ne suni direct sau să ne scrii pe WhatsApp.",
        },
        { status: 429 }
      );
    }

    const category = cleanString(body.category, 120);
    const machinery = cleanString(body.machinery, 200);
    const partNeeded = cleanString(body.partNeeded, 500);
    const partCode = cleanString(body.partCode, 120);
    const customerName = cleanString(body.customerName, 120);
    const customerPhone = cleanString(body.customerPhone, 40);
    const notes = cleanString(body.notes, 1500);

    if (!partNeeded || !customerName || !customerPhone) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Te rugăm să completezi cel puțin piesa dorită, numele și numărul de telefon.",
        },
        { status: 400 }
      );
    }

    const phoneDigits = customerPhone.replace(/\D/g, "");
    if (phoneDigits.length < 6) {
      return NextResponse.json(
        {
          ok: false,
          error: "Te rugăm să introduci un număr de telefon valid (minim 6 cifre).",
        },
        { status: 400 }
      );
    }

    const safeSubjectPart = partNeeded.replace(/[\r\n]+/g, " ").trim().slice(0, 60);

    const textSummary = [
      "Cerere nouă de ofertă — Acolada Tecuci",
      "----------------------------------------",
      `Categorie: ${category || "Nespecificat"}`,
      `Tractor / Utilaj: ${machinery || "Nespecificat"}`,
      `Piesă / Dimensiune: ${partNeeded}`,
      `Cod piesă / Serie: ${partCode || "—"}`,
      `Detalii suplimentare: ${notes || "—"}`,
      "----------------------------------------",
      `Client: ${customerName}`,
      `Telefon: ${customerPhone}`,
    ].join("\n");

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.QUOTE_TO_EMAIL || siteConfig.contact.email;
    const fromEmail =
      process.env.QUOTE_FROM_EMAIL || "Acolada Website <onboarding@resend.dev>";

    if (resendKey) {
      const htmlBody = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; color: #1e293b;">
          <h2 style="color: #1B4332; margin-bottom: 16px;">Cerere nouă de ofertă — Acolada</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Categorie</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(category || "Nespecificat")}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Tractor / Utilaj</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(machinery || "Nespecificat")}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Piesă / Dimensiune</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(partNeeded)}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Cod piesă</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(partCode || "—")}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Detalii</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(notes || "—")}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Nume client</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(customerName)}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Telefon</td><td style="padding: 8px;"><a href="tel:${escapeHtml(customerPhone)}">${escapeHtml(customerPhone)}</a></td></tr>
          </table>
        </div>
      `;

      let res: Response;
      try {
        res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [toEmail],
            subject: `Cerere ofertă Acolada: ${safeSubjectPart}`,
            text: textSummary,
            html: htmlBody,
          }),
          signal: AbortSignal.timeout(10000),
        });
      } catch (fetchError) {
        console.error("Resend network/timeout error:", fetchError);
        return NextResponse.json(
          {
            ok: false,
            error:
              "Serviciul de email nu a răspuns la timp. Te rugăm să folosești butonul WhatsApp sau telefonul.",
          },
          { status: 502 }
        );
      }

      if (!res.ok) {
        const errText = await res.text();
        console.error("Resend error:", errText);
        return NextResponse.json(
          {
            ok: false,
            error:
              "Nu am putut trimite emailul automat acum. Te rugăm să folosești butonul WhatsApp sau telefonul.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "email_sent",
        message:
          "Cererea ta a fost trimisă pe email către magazinul Acolada! Revenim către tine cât mai repede la numărul de telefon lăsat.",
      });
    }

    // Fallback când RESEND_API_KEY nu este încă configurat
    console.info("[Acolada Quote Fallback]\n" + textSummary);

    return NextResponse.json({
      ok: true,
      mode: "mailto_fallback",
      message:
        "Cererea a fost pregătită! Pentru cel mai rapid răspuns, trimite-o direct pe WhatsApp sau deschide-o în aplicația ta de email.",
      mailtoUrl: `mailto:${toEmail}?subject=${encodeURIComponent(
        `Cerere ofertă Acolada — ${safeSubjectPart}`
      )}&body=${encodeURIComponent(textSummary)}`,
    });
  } catch (error) {
    console.error("Quote API error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "A apărut o eroare la procesarea cererii. Te rugăm să încerci din nou.",
      },
      { status: 500 }
    );
  }
}
