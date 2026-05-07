import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Lead = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  cause: string;
  area?: string;
  message?: string;
  source?: string;
  ip?: string;
  userAgent?: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "leads.json");

async function readLeads(): Promise<Lead[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return JSON.parse(raw) as Lead[];
  } catch {
    return [];
  }
}

async function writeLeads(leads: Lead[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(leads, null, 2), "utf8");
}

function sanitize(v: unknown, max = 600): string {
  return String(v ?? "").trim().slice(0, max);
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({} as Record<string, unknown>));

    const name = sanitize(body.name, 120);
    const phone = sanitize(body.phone, 40);
    const cause = sanitize(body.cause, 1000);

    if (!name || !phone || !cause) {
      return NextResponse.json(
        { ok: false, error: "Campos obrigatórios: nome, telefone e causa." },
        { status: 400 }
      );
    }

    const lead: Lead = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
      name,
      phone,
      email: sanitize(body.email, 160) || undefined,
      address: sanitize(body.address, 240) || undefined,
      cause,
      area: sanitize(body.area, 80) || undefined,
      message: sanitize(body.message, 2000) || undefined,
      source: sanitize(body.source, 80) || "site",
      ip:
        req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        req.headers.get("x-real-ip") ||
        undefined,
      userAgent: req.headers.get("user-agent") || undefined
    };

    const leads = await readLeads();
    leads.unshift(lead);
    await writeLeads(leads);

    // Webhook opcional — defina LEAD_WEBHOOK_URL no .env para encaminhar
    if (process.env.LEAD_WEBHOOK_URL) {
      fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead)
      }).catch(() => {
        /* falha de webhook não invalida o lead capturado */
      });
    }

    return NextResponse.json({ ok: true, id: lead.id });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Erro ao registrar contato." },
      { status: 500 }
    );
  }
}
