import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

/* =======================================================================
   Conversão segura: DD-MM-YYYY → Date()
   ======================================================================= */
function parseDataBrasil(dataStr) {
  if (!dataStr) return null;

  // Verifica formato do input HTML "YYYY-MM-DD"
  if (/^\d{4}-\d{2}-\d{2}$/.test(dataStr)) {
    const [ano, mes, dia] = dataStr.split("-").map(Number);
    return new Date(ano, mes - 1, dia);
  }

  // Verifica formato DD-MM-YYYY (se você quiser usar em outro lugar)
  if (/^\d{2}-\d{2}-\d{4}$/.test(dataStr)) {
    const [dia, mes, ano] = dataStr.split("-").map(Number);
    return new Date(ano, mes - 1, dia);
  }

  // Fallback
  const dt = new Date(dataStr);
  return isNaN(dt) ? null : dt;
}

/* =======================================================================
   Auxiliares
   ======================================================================= */

// retorna "YYYY-MM-DD"
function dateKey(dt) {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// gera array com HOJE + 6 dias
function gerarProximos7Dias() {
  const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];
  const hoje = new Date();
  const lista = [];

  for (let i = 0; i < 7; i++) {
    const d = new Date(hoje);
    d.setDate(hoje.getDate() + i);

    lista.push({
      key: dateKey(d),
      label: diasSemana[d.getDay()],
      quantidade: 0,
    });
  }

  return lista;
}

// conta agendamentos dentro dos próximos 7 dias
function contarAgendamentos(listaAgendamentos) {
  const dias = gerarProximos7Dias();

  listaAgendamentos.forEach((ag) => {
    if (!ag?.data) return;

    // converte DD-MM-YYYY corretamente
    const dt = parseDataBrasil(ag.data);
    if (!dt) return;

    const chave = dateKey(dt);

    const index = dias.findIndex((d) => d.key === chave);
    if (index !== -1) dias[index].quantidade++;
  });

  return dias;
}

/* =======================================================================
   COMPONENTE PRINCIPAL
   ======================================================================= */

export default function GraficoLinha({ lista = [] }) {
  const [dados, setDados] = useState(gerarProximos7Dias());

  useEffect(() => {
    setDados(contarAgendamentos(lista));
  }, [lista]);

  return (
    <div
      style={{
        width: "100%",
        height: "150px",
        background: "#fff",
        borderRadius: "12px",
        padding: "16px",
      }}
    >
      <h3 style={{ fontSize: "14px", marginBottom: "0px" }}>Próximos 7 dias</h3>

      <ResponsiveContainer width="100%" height={130}>
        <LineChart
          data={dados}
          margin={{ top: 25, right: 0, left: 0, bottom: 0 }}
        >
          <CartesianGrid stroke="#e8eef3" vertical={false} />

          <XAxis
            dataKey="label"
            tick={{ fontSize: 12 }}
            axisLine={true}
            tickLine={false}
          />

          <YAxis hide />

          <Tooltip
            formatter={(v) => [`${v} serviços`, "Quantidade"]}
            labelFormatter={(label, payload) =>
              payload?.length ? payload[0].payload.key : label
            }
          />

          <Area
            type="monotone"
            dataKey="quantidade"
            stroke="#74b9ff"
            fill="#74b9ff"
            fillOpacity={0.25}
            isAnimationActive={true}
            activeDot={false}
            tooltipType="none"
          />

          <Line
            type="monotone"
            dataKey="quantidade"
            stroke="#74b9ff"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
