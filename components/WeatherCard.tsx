type Props = {
  cidade: string;
  temperatura: number;
  umidade: number;
  vento: number;
};

function corTemperatura(temp: number): string {
  if (temp < 15) return "bg-blue-100 border-blue-300";
  if (temp < 25) return "bg-green-100 border-green-300";
  if (temp < 35) return "bg-orange-100 border-orange-300";
  return "bg-red-100 border-red-300";
}

export default function WeatherCard({ cidade, temperatura, umidade, vento }: Props) {
  return (
    <div className={`rounded-2xl border-2 shadow-lg p-6 flex flex-col gap-3 ${corTemperatura(temperatura)}`}>
      <h2 className="text-xl font-bold text-gray-800">{cidade}</h2>

      <div className="flex items-end gap-1">
        <span className="text-5xl font-semibold text-gray-900">{temperatura}°</span>
        <span className="text-lg text-gray-500 mb-1">C</span>
      </div>

      <div className="flex gap-4 text-sm text-gray-700">
        <span>Umidade: <strong>{umidade}%</strong></span>
        <span>Vento: <strong>{vento} km/h</strong></span>
      </div>
    </div>
  );
}
