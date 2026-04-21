"use client";

import { useEffect, useState } from "react";
import WeatherCard from "@/components/WeatherCard";

type DadosClima = {
  cidade: string;
  temperatura: number;
  umidade: number;
  vento: number;
};

export default function Home() {
  const [dados, setDados] = useState<DadosClima[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch("/api/clima")
      .then((res) => res.json())
      .then((data) => setDados(data))
      .catch(() => setErro("Erro ao buscar dados meteorológicos."))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">
          Dashboard Meteorológico
        </h1>
        <p className="text-gray-500 mb-8">
          Dados em tempo real das principais cidades brasileiras
        </p>

        {carregando && (
          <p className="text-gray-500">Carregando dados...</p>
        )}

        {erro && (
          <p className="text-red-500">{erro}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dados.map((item) => (
            <WeatherCard
              key={item.cidade}
              cidade={item.cidade}
              temperatura={item.temperatura}
              umidade={item.umidade}
              vento={item.vento}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
