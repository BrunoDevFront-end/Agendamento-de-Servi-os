import React, { useState } from "react";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { BsCircleFill } from "react-icons/bs";
import imgExcluir from "../assets/excluir.png";

function formatarDataBR(iso) {
  if (!iso) return "";
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function obterCorStatus(status) {
  const cores = {
    pendente: "#ffcc00",
    concluido: "#4caf50",
    cancelado: "#f44336",
  };
  return cores[status] || "#999";
}

export default function Agendamento({
  id,
  nome,
  servico,
  data,
  valor,
  telefone,
  obs,
  hora,
  email,
  status,
  atualizarStatus,
  remover,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const alternar = () => setIsOpen((prev) => !prev);

  const excluirServico = () => {
    if (
      window.confirm(`Tem certeza que deseja excluir o agendamento de ${nome}?`)
    ) {
      remover(id);
    }
  };

  return (
    <div className={`agendamento-item ${isOpen ? "aberto" : ""}`}>
      {/* Cabeçalho */}
      <div
        className={`servico-agendado ${isOpen ? "aberto" : ""}`}
        onClick={alternar}
      >
        <p className="nome">{nome}</p>
        <p className="servico">{servico}</p>
        <p className="data">{formatarDataBR(data)}</p>

        <p className="valor">
          {valor}
          {isOpen ? (
            <MdKeyboardArrowUp className="seta" />
          ) : (
            <MdKeyboardArrowDown className="seta" />
          )}
        </p>

        <BsCircleFill
          className="circulo-status"
          color={obterCorStatus(status)}
        />
      </div>

      {/* Detalhes */}
      {isOpen && (
        <div className="detalhes-servico">
          <p>📞 Tel: {telefone}</p>
          <p>📧 Email: {email}</p>
          <p>🕒 Hora: {hora}</p>
          <p>📝 Observações: {obs}</p>

          <div className="div-select-button">
            <select
              value={status}
              onChange={(e) => atualizarStatus(id, e.target.value)}
            >
              <option value="pendente">🟡 Pendente</option>
              <option value="concluido">🟢 Concluído</option>
              <option value="cancelado">🔴 Cancelado</option>
            </select>

            <button className="btn-excluir" onClick={excluirServico}>
              <img src={imgExcluir} alt="Excluir" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
