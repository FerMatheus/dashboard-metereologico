import { NextRequest, NextResponse } from "next/server";
import { buscarClimaCidade, buscarTodasCidades, CIDADES } from "@/lib/clima";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const cidadeParam = searchParams.get("cidade");

  if (cidadeParam) {
    const cidade = CIDADES.find((c) => c.nome === cidadeParam);
    if (!cidade) {
      return NextResponse.json({ erro: "Cidade não encontrada" }, { status: 404 });
    }
    const dados = await buscarClimaCidade(cidade.nome, cidade.lat, cidade.lon);
    return NextResponse.json(dados);
  }

  const dados = await buscarTodasCidades();
  return NextResponse.json(dados);
}
