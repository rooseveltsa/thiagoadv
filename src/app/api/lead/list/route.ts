import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FILE = path.join(process.cwd(), "data", "leads.json");

/**
 * GET /api/lead/list?token=...
 * Protegido por LEAD_ADMIN_TOKEN no .env. Sem token configurado, endpoint
 * responde 404 — evita exposição acidental.
 */
export async function GET(req: Request) {
  const token = process.env.LEAD_ADMIN_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const url = new URL(req.url);
  if (url.searchParams.get("token") !== token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const raw = await fs.readFile(FILE, "utf8");
    return NextResponse.json({ ok: true, leads: JSON.parse(raw) });
  } catch {
    return NextResponse.json({ ok: true, leads: [] });
  }
}
