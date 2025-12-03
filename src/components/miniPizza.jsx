import { PieChart, Pie, Cell } from "recharts";
import { BsCircleFill } from "react-icons/bs";
import { FiDollarSign } from "react-icons/fi";

export default function MiniPizza({ lista = [] }) {
  const { pendentes, concluidos, cancelados, valorTotal } = lista.reduce(
    (acc, item) => {
      // Contagem dos status
      if (item.status === "pendente") acc.pendentes++;
      if (item.status === "concluido") acc.concluidos++;
      if (item.status === "cancelado") acc.cancelados++;

      // Somatório do valor
      if (item.status === "pendente" || item.status === "concluido") {
        const numero = Number(
          String(item.valor)
            .replace(/[^\d,]/g, "")
            .replace(",", ".")
        );
        acc.valorTotal += isNaN(numero) ? 0 : numero;
      }

      return acc;
    },
    { pendentes: 0, concluidos: 0, cancelados: 0, valorTotal: 0 }
  );

  /* ==========================================================
     GRÁFICO
     ========================================================== */
  const data = [
    { name: "Pendentes", value: pendentes === 0 ? 0.0001 : pendentes },
    { name: "Concluídos", value: concluidos === 0 ? 0.0001 : concluidos },
    { name: "Cancelados", value: cancelados === 0 ? 0.0001 : cancelados },
  ];

  const COLORS = ["#ffcc00", "#4caf50", "#f44336"];

  const formatar = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="pizza-card">
      <div className="card">
        {/* --- Legenda / Resumo --- */}
        <div className="spans-card">
          <span className="card-pd">
            <BsCircleFill className="icon-card" color="#ffcc00" /> Pendentes:{" "}
            {pendentes}
          </span>

          <span className="card-cl">
            <BsCircleFill className="icon-card" color="#4caf50" /> Concluídos:{" "}
            {concluidos}
          </span>

          <span className="card-cancel">
            <BsCircleFill className="icon-card" color="#f44336" /> Cancelados:{" "}
            {cancelados}
          </span>

          <span className="valor-card">
            <FiDollarSign color="#16A34A" /> Total: {formatar(valorTotal)}
          </span>
        </div>

        {/* --- Gráfico --- */}
        <div className="pizza">
          <PieChart width={300} height={150}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={70}
              dataKey="value"
              paddingAngle={2}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </div>
      </div>
    </div>
  );
}
