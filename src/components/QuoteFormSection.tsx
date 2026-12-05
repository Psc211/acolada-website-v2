"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Store,
} from "lucide-react";
import {
  buildQuoteWhatsAppMessage,
  buildTelUrl,
  buildWhatsAppUrl,
  siteConfig,
} from "@/config/site";

export interface QuoteFormSectionProps {
  selectedCategoryId: string;
  onCategoryChange: (categoryId: string) => void;
  machineryInputRef?: React.RefObject<HTMLInputElement | null>;
}

interface QuoteSubmitResult {
  mode: "email_sent" | "mailto_fallback";
  message: string;
  mailtoUrl?: string;
}

export function QuoteFormSection({
  selectedCategoryId,
  onCategoryChange,
  machineryInputRef,
}: QuoteFormSectionProps) {
  const [machinery, setMachinery] = useState("");
  const [partNeeded, setPartNeeded] = useState("");
  const [partCode, setPartCode] = useState("");
  const [notes, setNotes] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitResult, setSubmitResult] = useState<QuoteSubmitResult | null>(null);
  const [waTriggered, setWaTriggered] = useState(false);

  const selectedCategoryTitle = useMemo(() => {
    if (!selectedCategoryId) return "";
    if (selectedCategoryId === "altele") return "Piese auto / Altele";
    return (
      siteConfig.categories.find((cat) => cat.id === selectedCategoryId)?.title || ""
    );
  }, [selectedCategoryId]);

  const currentWhatsAppUrl = useMemo(() => {
    const message = buildQuoteWhatsAppMessage({
      categoryTitle: selectedCategoryTitle,
      machinery,
      partNeeded,
      partCode,
      notes,
      customerName,
      customerPhone,
    });
    return buildWhatsAppUrl(message);
  }, [
    selectedCategoryTitle,
    machinery,
    partNeeded,
    partCode,
    notes,
    customerName,
    customerPhone,
  ]);

  function handleWhatsAppClick() {
    setErrorMessage(null);
    if (!partNeeded.trim() && !machinery.trim()) {
      setErrorMessage(
        "Scrie cel puțin ce piesă / dimensiune cauți sau ce tractor / utilaj ai, apoi apasă din nou pe WhatsApp."
      );
      return;
    }

    setWaTriggered(true);
    window.open(currentWhatsAppUrl, "_blank", "noopener,noreferrer");
  }

  async function handleEmailSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    setErrorMessage(null);
    setSubmitResult(null);

    if (!partNeeded.trim() || !customerName.trim() || !customerPhone.trim()) {
      setErrorMessage(
        "Pentru trimiterea prin email, te rugăm să completezi piesa dorită, numele și numărul de telefon."
      );
      return;
    }

    const phoneDigits = customerPhone.replace(/\D/g, "");
    if (phoneDigits.length < 6) {
      setErrorMessage(
        "Te rugăm să introduci un număr de telefon valid (minim 6 cifre) ca să te putem suna înapoi."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          category: selectedCategoryTitle,
          machinery: machinery.trim(),
          partNeeded: partNeeded.trim(),
          partCode: partCode.trim(),
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          notes: notes.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        mode?: "email_sent" | "mailto_fallback";
        message?: string;
        mailtoUrl?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ||
            "Nu am putut trimite cererea acum. Te rugăm să folosești butonul WhatsApp sau să ne suni."
        );
        return;
      }

      setSubmitResult({
        mode: data.mode || "email_sent",
        message:
          data.message ||
          "Cererea ta a fost înregistrată! Revenim către tine cât mai repede.",
        mailtoUrl: data.mailtoUrl,
      });

      if (data.mode === "email_sent") {
        setPartNeeded("");
        setPartCode("");
        setNotes("");
      }
    } catch {
      setErrorMessage(
        "A apărut o eroare de conexiune. Poți trimite cererea instant pe WhatsApp sau ne poți suna direct."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="cerere-oferta"
      className="border-b border-slate-200/70 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Coloana stângă: Explicație clară pentru fermieri & mecanici */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-600/20 bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-700">
              <Send className="h-3.5 w-3.5" />
              Cerere rapidă de ofertă
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-forest-950 sm:text-3xl lg:text-4xl">
              Spune-ne ce piesă, anvelopă sau baterie cauți
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Formularul este făcut pentru{" "}
              <strong className="font-semibold text-slate-800">
                tractoare, utilaje agricole și piese uzuale
              </strong>
              . Nu îți cerem serie de șasiu (VIN) obligatorie și nu ai nevoie neapărat de
              codul de piesă.
            </p>

            {/* Card evidențiat pentru poză pe WhatsApp */}
            <div className="mt-6 rounded-2xl border border-whatsapp/25 bg-emerald-50/70 p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-whatsapp text-white shadow-xs">
                  <Camera className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-forest-950">
                    Cel mai rapid: trimite poză pe WhatsApp
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    Nu știi codul piesei? Completează ce știi, apasă{" "}
                    <strong>„Trimite pe WhatsApp”</strong> și atașează direct o poză cu
                    piesa veche (eventual lângă o ruletă) sau cu dimensiunea de pe anvelopă.
                  </p>
                </div>
              </div>
            </div>

            {/* Telefon direct & ridicare locală */}
            <div className="mt-4 space-y-3 rounded-2xl border border-slate-200 bg-surface p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Preferi să vorbești direct?
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-800">
                    Sună-ne și verificăm stocul pe loc
                  </p>
                </div>
                <a
                  href={buildTelUrl()}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-forest-800 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-forest-900"
                >
                  <Phone className="h-4 w-4" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </div>

              <div className="flex items-start gap-2.5 border-t border-slate-200/80 pt-3 text-sm text-slate-600">
                <Store className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>
                  <strong className="font-semibold text-slate-800">
                    Ridicare directă din magazin:
                  </strong>{" "}
                  Tecuci, Galați, România, Str. Cuza Vodă nr. 3.
                </span>
              </div>
            </div>
          </div>

          {/* Coloana dreaptă: Formularul de cerere */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleEmailSubmit}
              noValidate
              className="rounded-3xl border border-slate-200 bg-surface p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Categoria */}
                <div>
                  <label
                    htmlFor="quote-category"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Categorie
                  </label>
                  <select
                    id="quote-category"
                    name="category"
                    value={selectedCategoryId}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-2xs transition focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/20"
                  >
                    <option value="">Alege categoria (opțional)</option>
                    {siteConfig.categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.title}
                      </option>
                    ))}
                    <option value="altele">Piese auto / Altele</option>
                  </select>
                </div>

                {/* Marcă & model utilaj */}
                <div>
                  <label
                    htmlFor="quote-machinery"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Marcă &amp; model utilaj / tractor
                  </label>
                  <input
                    ref={machineryInputRef}
                    id="quote-machinery"
                    name="machinery"
                    type="text"
                    value={machinery}
                    onChange={(e) => setMachinery(e.target.value)}
                    placeholder="ex: UTB U650, Belarus 820, John Deere 6420, Remorcă RM5"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/20"
                  />
                </div>

                {/* Piesa căutată */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="quote-part"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Piesa căutată sau dimensiunea anvelopei{" "}
                    <span className="text-amber-700">*</span>
                  </label>
                  <input
                    id="quote-part"
                    name="partNeeded"
                    type="text"
                    required
                    value={partNeeded}
                    onChange={(e) => setPartNeeded(e.target.value)}
                    placeholder="ex: Anvelopă spate 14.9-28, Baterie 180Ah, Disc ambreiaj, Pompă hidraulică"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/20"
                  />
                </div>

                {/* Cod piesă (opțional) */}
                <div>
                  <label
                    htmlFor="quote-code"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Cod piesă{" "}
                    <span className="font-normal text-slate-500">(opțional)</span>
                  </label>
                  <input
                    id="quote-code"
                    name="partCode"
                    type="text"
                    value={partCode}
                    onChange={(e) => setPartCode(e.target.value)}
                    placeholder="Lasă liber dacă nu îl știi"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/20"
                  />
                </div>

                {/* Detalii suplimentare */}
                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Alte detalii{" "}
                    <span className="font-normal text-slate-500">(opțional)</span>
                  </label>
                  <input
                    id="quote-notes"
                    name="notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="ex: număr de caneluri, diametru, parte stânga/dreapta"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/20"
                  />
                </div>

                {/* Nume */}
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Numele tău <span className="text-amber-700">*</span>
                  </label>
                  <input
                    id="quote-name"
                    name="customerName"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="ex: Ion Popescu"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/20"
                  />
                </div>

                {/* Telefon */}
                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Număr de telefon <span className="text-amber-700">*</span>
                  </label>
                  <input
                    id="quote-phone"
                    name="customerPhone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="ex: 07xx xxx xxx"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/20"
                  />
                </div>
              </div>

              {/* Notă vizibilă despre poză */}
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-forest-800/10 bg-forest-50 px-4 py-3 text-sm text-slate-700">
                <Camera className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                <p>
                  Nu știi codul piesei? Apasă <strong>„Trimite pe WhatsApp”</strong> și
                  atașează direct o poză cu piesa veche sau cu dimensiunea de pe anvelopă.
                </p>
              </div>

              {/* Mesaj de eroare */}
              {errorMessage && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <div>
                    <p className="font-medium">{errorMessage}</p>
                  </div>
                </div>
              )}

              {/* Butoane de trimitere */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleWhatsAppClick}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-whatsapp-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 sm:text-base"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Trimite pe WhatsApp</span>
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Se trimite...</span>
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4" />
                      <span>Trimite prin Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Link direct WhatsApp dacă s-a generat (util și dacă browserul blochează popup-ul) */}
              {waTriggered && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                  <span>
                    Mesajul pentru WhatsApp a fost pregătit către{" "}
                    <strong>{siteConfig.contact.phoneDisplay}</strong>.
                  </span>
                  <a
                    href={currentWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-whatsapp-dark underline underline-offset-2 hover:text-forest-900"
                  >
                    <span>Deschide WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              {/* Rezultat trimitere email / fallback */}
              {submitResult && (
                <div
                  role="status"
                  className={`mt-4 rounded-2xl border p-4 text-sm ${
                    submitResult.mode === "email_sent"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                      : "border-amber-200 bg-amber-50 text-slate-800"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        submitResult.mode === "email_sent"
                          ? "text-emerald-700"
                          : "text-amber-700"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="font-semibold">{submitResult.message}</p>

                      {submitResult.mode === "mailto_fallback" && (
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          {submitResult.mailtoUrl && (
                            <a
                              href={submitResult.mailtoUrl}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-amber-700"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Deschide în aplicația de email</span>
                            </a>
                          )}
                          <a
                            href={currentWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-whatsapp px-4 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-whatsapp-dark"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Trimite și pe WhatsApp</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
