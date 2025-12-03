import React, { useState } from "react";

/* --- Imports de imagens --- */
import iconUsuario from "../assets/icon-usuario.png";
import logo from "../assets/logo.png";
import iconCadastro from "../assets/icon+.png";

/* --- Imports de componentes --- */
import Agendamento from "../components/agendamento.jsx";
import MiniPizza from "../components/miniPizza.jsx";
import GraficoLinha from "../components/grafico.jsx";

/* --- Imports de estilos e ícones --- */
import "../style/Agenda.css";
import { MdKeyboardArrowDown } from "react-icons/md";
import { IoMdClose } from "react-icons/io";

function Agenda() {
  /* ----------------------------------------------------
     Estados principais
  ---------------------------------------------------- */
  const [valor, setValor] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");
  const [filtroPesquisa, setPesquisa] = useState("");
  const [listaAgendamentos, setListaAgendamentos] = useState([]);
  const [erros, setErros] = useState({});
  const [mostrarForm, setMostrarForm] = useState(false);

  /* --- Estado do novo serviço --- */
  const [novoServico, setNovoServico] = useState({
    nome: "",
    email: "",
    obs: "",
    telefone: "",
    servico: "",
    data: "",
    hora: "",
    valor: "",
    status: "",
    atualizarStatus: "",
  });

  /* ----------------------------------------------------
     Funções auxiliares
  ---------------------------------------------------- */
  function hojeISO() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
  }

  /* ----------------------------------------------------
     Função cadastrar
  ---------------------------------------------------- */
  const cadastrar = (e) => {
    e.preventDefault();
    let errosTemp = {};

    if (!novoServico.nome) errosTemp.nome = "Digite o nome!";
    if (!novoServico.email) errosTemp.email = "Digite o email!";
    else {
      const regexEmail = /\S+@\S+\.\S+/;
      if (!regexEmail.test(novoServico.email))
        errosTemp.email = "Email inválido!";
    }

    if (!novoServico.telefone) errosTemp.telefone = "Digite o telefone";
    if (!novoServico.servico) errosTemp.servico = "Digite um serviço!";
    if (!novoServico.valor) errosTemp.valor = "Digite um valor!";

    if (Object.keys(errosTemp).length > 0) {
      setErros(errosTemp);
      return;
    }

    setErros({});

    const servicoFinal = {
      ...novoServico,
      valor: valor,
      status: "pendente",
      id: crypto.randomUUID(),
      data: novoServico.data,
    };

    setListaAgendamentos([...listaAgendamentos, servicoFinal]);

    setNovoServico({
      nome: "",
      email: "",
      telefone: "",
      servico: "",
      obs: "",
      data: "",
      hora: "",
      valor: "",
      status: "",
      atualizarStatus: "",
    });

    setValor("");
  };

  /* ----------------------------------------------------
     Formatar valor em moeda
  ---------------------------------------------------- */
  const formatar = (e) => {
    let v = e.target.value.replace(/\D/g, "");

    if (!v) {
      setValor("");
      setNovoServico({ ...novoServico, valor: "" });
      return;
    }

    const numero = Number(v) / 100;
    const formatado = numero.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

    setValor(formatado);
    setNovoServico({ ...novoServico, valor: formatado });
  };

  /* ----------------------------------------------------
     Atualizar status de agendamento
  ---------------------------------------------------- */
  const atualizarStatus = (id, novoStatus) => {
    const novaLista = listaAgendamentos.map((item) =>
      item.id === id ? { ...item, status: novoStatus } : item
    );
    setListaAgendamentos(novaLista);
  };

  /* ----------------------------------------------------
     Filtros: status + pesquisa
  ---------------------------------------------------- */
  const listaFiltradaEPesquisa = listaAgendamentos
    .filter((item) => (filtroStatus ? item.status === filtroStatus : true))
    .filter((item) =>
      filtroPesquisa
        ? item.nome.toLowerCase().includes(filtroPesquisa.toLowerCase()) ||
          item.servico.toLowerCase().includes(filtroPesquisa.toLowerCase())
        : true
    );

  /* ----------------------------------------------------
     Ordenação por data e hora
  ---------------------------------------------------- */
  const listaOrdenada = [...listaFiltradaEPesquisa].sort((a, b) => {
    const dataA = new Date(a.data);
    const dataB = new Date(b.data);

    if (dataA - dataB !== 0) return dataA - dataB;

    const [horaA, minutoA] = a.hora.split(":").map(Number);
    const [horaB, minutoB] = b.hora.split(":").map(Number);

    if (horaA !== horaB) return horaA - horaB;
    return minutoA - minutoB;
  });

  /* ----------------------------------------------------
     Remover agendamento
  ---------------------------------------------------- */
  const removerAgendamento = (id) => {
    setListaAgendamentos((prev) => prev.filter((item) => item.id !== id));
  };

  /* ----------------------------------------------------
     JSX
  ---------------------------------------------------- */
  return (
    <div className="container-pai">
      <div className="header">
        {mostrarForm && <div className="overlay"></div>}

        <nav className="nav-header">
          <div className="logo1">
            <img src={logo} />
            <h2>ServiX</h2>
          </div>

          <div className="nav-conteudo">
            <ul>
              <li>Sair</li>
              <li>configurações</li>
              <li>Perfil</li>
              <img src={iconUsuario} />
            </ul>
          </div>
        </nav>
      </div>

      <div className="container">
        {/* --------------------------------------
            FORMULÁRIO DE AGENDAMENTO
        -------------------------------------- */}
        <form
          className={`form-agendar ${mostrarForm ? "aberto" : ""}`}
          onSubmit={cadastrar}
        >
          <button
            className="btn-fecharForm"
            onClick={() => setMostrarForm(false)}
          >
            <IoMdClose className="X" />
          </button>

          <h1>Agendar Serviço</h1>
          <br />

          {/* Nome */}
          <label htmlFor="nome">
            Nome {!novoServico.nome && <span>*</span>}
          </label>
          <input
            type="text"
            id="nome"
            value={novoServico.nome}
            onChange={(e) =>
              setNovoServico({ ...novoServico, nome: e.target.value })
            }
            placeholder="Digite o nome!"
          />
          {erros.nome && <small className="erro">{erros.nome}</small>}

          <br />

          {/* Email */}
          <label htmlFor="email">Email</label>
          <input
            type="text"
            id="email"
            value={novoServico.email}
            onChange={(e) =>
              setNovoServico({ ...novoServico, email: e.target.value })
            }
            placeholder="Digite o email!"
          />
          {erros.email && <small className="erro">{erros.email}</small>}

          <br />

          {/* Telefone */}
          <label htmlFor="telefone">
            Telefone {!novoServico.telefone && <span>*</span>}
          </label>
          <input
            type="text"
            id="telefone"
            value={novoServico.telefone}
            onChange={(e) =>
              setNovoServico({ ...novoServico, telefone: e.target.value })
            }
            placeholder="(00) 00000-0000"
          />
          {erros.telefone && <small className="erro">{erros.telefone}</small>}

          <br />

          {/* Serviço */}
          <label htmlFor="servico">
            Serviço {!novoServico.servico && <span>*</span>}
          </label>
          <input
            type="servico"
            id="servico"
            value={novoServico.servico}
            onChange={(e) =>
              setNovoServico({ ...novoServico, servico: e.target.value })
            }
            placeholder="Digite o Serviço!"
          />
          {erros.servico && <small className="erro">{erros.servico}</small>}

          <br />

          {/* Observação */}
          <label htmlFor="obs">Obs:</label>
          <textarea
            id="obs"
            value={novoServico.obs}
            onChange={(e) =>
              setNovoServico({ ...novoServico, obs: e.target.value })
            }
            placeholder="Escreva uma Observação!"
          />
          <br />

          {/* Data e hora */}
          <div className="hora-data">
            <div className="data">
              <label htmlFor="data">
                Data {!novoServico.data && <span>*</span>}
              </label>
              <input
                className="input-data"
                type="date"
                id="data"
                min={hojeISO()}
                value={novoServico.data}
                onChange={(e) =>
                  setNovoServico({ ...novoServico, data: e.target.value })
                }
                required
              />
            </div>

            <div className="hora">
              <label htmlFor="hora">
                Hora {!novoServico.hora && <span>*</span>}
              </label>
              <input
                className="input-hora"
                type="time"
                id="hora"
                value={novoServico.hora}
                onChange={(e) =>
                  setNovoServico({ ...novoServico, hora: e.target.value })
                }
                required
              />
            </div>
          </div>

          <br />

          {/* Valor */}
          <label htmlFor="valor">
            Valor {!novoServico.valor && <span>*</span>}
          </label>
          <input
            type="text"
            id="valor"
            value={valor}
            onChange={formatar}
            placeholder="R$ 0,00"
          />
          {erros.valor && <small className="erro">{erros.valor}</small>}

          <br />

          {/* Botão submit */}
          <button
            className="button-agendar"
            type="submit"
            onClick={() => setMostrarForm(false)}
          >
            Agendar
          </button>

          <br />
          <br />
          <br />
          <br />
        </form>

        {/* --------------------------------------
            LISTA DE SERVIÇOS AGENDADOS
        -------------------------------------- */}
        <div className="container-servicos">
          <div className="div-iconh1">
            <img
              src={iconCadastro}
              className="iconCadastro"
              onClick={() => setMostrarForm(true)}
            />
            <h1>Serviços agendados</h1>
          </div>

          <div className="painel-agendados">
            {/* Filtros */}
            <div className="container-filtro">
              <div className="filtro">
                <label>Status</label>
                <select
                  className="select-filtro"
                  value={filtroStatus}
                  onChange={(e) => setFiltroStatus(e.target.value)}
                >
                  <option value="">Todos...</option>
                  <option value="pendente">pendente</option>
                  <option value="concluido">concluído</option>
                  <option value="cancelado">cancelado</option>
                </select>
              </div>

              <div className="pesquisa">
                <label>Pesquisar</label>
                <input
                  className="pesquisa-input"
                  alue={filtroPesquisa}
                  onChange={(e) => setPesquisa(e.target.value)}
                  type="text"
                  placeholder="digite..."
                />
              </div>
            </div>

            {/* Categorias */}
            <div className="container-categorias">
              <div className="categorias">
                <label>Cliente</label>
                <label>Serviço</label>
                <label>Data</label>
                <label>Valor</label>
              </div>
              <div className="indicativos"></div>
            </div>

            {/* Listagem + gráficos */}
            <div className="agendamentos-miniPizza">
              <div className="agendamentos">
                {listaOrdenada.map((item) => (
                  <Agendamento
                    key={item.id}
                    id={item.id}
                    nome={item.nome}
                    email={item.email}
                    telefone={item.telefone}
                    servico={item.servico}
                    obs={item.obs}
                    data={item.data}
                    hora={item.hora}
                    valor={item.valor}
                    status={item.status}
                    atualizarStatus={atualizarStatus}
                    remover={removerAgendamento}
                  />
                ))}
              </div>

              <div className="area-cards">
                <div className="card-grafico">
                  <GraficoLinha lista={listaAgendamentos} />
                </div>

                <MiniPizza lista={listaAgendamentos} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Agenda;
