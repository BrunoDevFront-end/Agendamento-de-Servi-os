import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    // Validação simples (para ser substituída depois)
    const isEmailValido = email === "admin@servix.com";
    const isSenhaValida = senha === "123";

    if (isEmailValido && isSenhaValida) {
      localStorage.setItem("token", "usuario-logado");
      navigate("/Agenda");
    } else {
      alert("Email ou senha incorretos");
    }
  }

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleLogin}>
        <h1 className="logo">ServiX</h1>
        <p className="login-info">
          Use o email: <strong>admin@servix.com</strong>
        </p>
        <br />
        <p>
          Senha: <strong>123</strong>
        </p>
        <br />
        <div className="input-group">
          <input
            type="email"
            required
            placeholder=" "
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Email</label>
        </div>

        <div className="input-group">
          <input
            type="password"
            required
            placeholder=" "
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
          <label>Senha</label>
        </div>

        <button className="login-button" type="submit">
          Entrar
        </button>
      </form>
    </div>
  );
}
