
import { NextResponse } from "next/server";

export async function GET() {
  // Apenas demonstrativo: aqui você reconsultaria pesquisas salvas e enviaria e-mails de alerta.
  return NextResponse.json({ ok: true, ranAt: new Date().toISOString() });
}
