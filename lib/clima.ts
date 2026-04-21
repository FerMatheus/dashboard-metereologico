export const CIDADES = [
  { nome: "São Paulo", lat: -23.5505, lon: -46.6333 },
  { nome: "Rio de Janeiro", lat: -22.9068, lon: -43.1729 },
  { nome: "Brasília", lat: -15.7801, lon: -47.9292 },
  { nome: "Salvador", lat: -12.9714, lon: -38.5014 },
  { nome: "Fortaleza", lat: -3.7172, lon: -38.5434 },
];

export type DadosClima = {
  cidade: string;
  temperatura: number;
  umidade: number;
  vento: number;
};

export async function buscarClimaCidade(
  nome: string,
  lat: number,
  lon: number
): Promise<DadosClima> {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,wind_speed_10m` +
    `&wind_speed_unit=kmh&timezone=America%2FSao_Paulo`;

  const res = await fetch(url, { next: { revalidate: 300 } });
  const data = await res.json();

  return {
    cidade: nome,
    temperatura: data.current.temperature_2m,
    umidade: data.current.relative_humidity_2m,
    vento: data.current.wind_speed_10m,
  };
}

export async function buscarTodasCidades(): Promise<DadosClima[]> {
  return Promise.all(
    CIDADES.map((c) => buscarClimaCidade(c.nome, c.lat, c.lon))
  );
}
