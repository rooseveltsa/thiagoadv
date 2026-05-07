"use client";

import React, { useState } from "react";

const AREAS = [
  "Direito Empresarial",
  "Contratos",
  "Direito Civil",
  "Direito Trabalhista",
  "Direito de Família",
  "Consultivo Jurídico",
  "Societário e M&A",
  "Defesa e Contencioso"
];

type FormState = {
  name: string;
  phone: string;
  email: string;
  address: string;
  area: string;
  cause: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  email: "",
  address: "",
  area: "",
  cause: ""
};

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [data, setData] = useState<FormState>(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const update =
    (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setData((prev) => ({ ...prev, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "site-form" })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Falha ao enviar.");
      }

      setStatus("sent");

      const text = [
        `Olá! Sou ${data.name}.`,
        data.area ? `Área de interesse: ${data.area}.` : null,
        `Causa / situação: ${data.cause}`,
        data.address ? `Endereço: ${data.address}` : null,
        data.email ? `E-mail: ${data.email}` : null,
        `Telefone: ${data.phone}`
      ]
        .filter(Boolean)
        .join("\n");

      window.open(
        `https://wa.me/5561984086065?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer"
      );
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Erro inesperado.");
    }
  };

  const inputCls =
    "w-full border-b border-gold/25 bg-transparent py-4 text-sm text-snow placeholder:text-muted focus:border-gold focus:outline-none transition-colors";

  return (
    <form onSubmit={onSubmit} className="reveal space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Field label="Nome">
          <input
            type="text"
            required
            value={data.name}
            onChange={update("name")}
            placeholder="Seu nome completo"
            className={inputCls}
            autoComplete="name"
          />
        </Field>
        <Field label="Telefone / WhatsApp">
          <input
            type="tel"
            required
            value={data.phone}
            onChange={update("phone")}
            placeholder="(00) 00000-0000"
            className={inputCls}
            autoComplete="tel"
          />
        </Field>
        <Field label="E-mail">
          <input
            type="email"
            value={data.email}
            onChange={update("email")}
            placeholder="seu@email.com"
            className={inputCls}
            autoComplete="email"
          />
        </Field>
        <Field label="Área de interesse">
          <select value={data.area} onChange={update("area")} className={`${inputCls} appearance-none`}>
            <option value="" className="bg-ink">
              Selecione uma área
            </option>
            {AREAS.map((a) => (
              <option key={a} value={a} className="bg-ink">
                {a}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Endereço">
        <input
          type="text"
          value={data.address}
          onChange={update("address")}
          placeholder="Cidade · UF · Bairro / Rua"
          className={inputCls}
          autoComplete="street-address"
        />
      </Field>

      <Field label="Causa / situação">
        <textarea
          required
          rows={4}
          value={data.cause}
          onChange={update("cause")}
          placeholder="Descreva resumidamente sua causa ou a situação jurídica que precisa de orientação."
          className={`${inputCls} resize-none`}
        />
      </Field>

      <div className="flex flex-col items-start gap-4 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Seus dados serão registrados e tratados com sigilo. Após o envio, abriremos o
          WhatsApp para concluir o atendimento.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center justify-center border border-gold/70 px-7 py-3.5 text-[0.72rem] font-medium uppercase tracking-wider3 text-gold transition-all duration-300 hover:border-gold hover:bg-gold hover:text-ink disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? "Enviando..." : "Enviar mensagem"}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="ml-3 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      {status === "sent" && (
        <p className="text-xs text-gold">
          Recebemos seu contato. Abrimos o WhatsApp para você concluir o envio.
        </p>
      )}
      {status === "error" && (
        <p className="text-xs text-red-400">{errorMsg || "Erro ao enviar. Tente novamente."}</p>
      )}
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[0.65rem] uppercase tracking-wider3 text-gold/80">{label}</span>
      {children}
    </label>
  );
}
