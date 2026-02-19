"use client";
import Link from "next/link";
import { getToken, clearToken } from "../lib/auth";

export default function Landing() {
  const token = typeof window !== "undefined" ? getToken() : null;

  return (
    <div className="container">
      <div className="nav">
        <div className="brand">Arquitech <span className="badge">Powered by Orkio</span></div>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          {token ? (
            <>
              <Link className="badge" href="/architech/new">Criar Projeto</Link>
              <button className="badge" onClick={() => { clearToken(); window.location.href="/"; }}>Sair</button>
            </>
          ) : (
            <>
              <Link className="badge" href="/login">Entrar</Link>
              <Link className="badge" href="/signup">Criar conta</Link>
            </>
          )}
        </div>
      </div>

      <section className="hero">
        <h1 className="h1">Implantação de Lojas em Shopping Centers, com controle total.</h1>
        <p className="p">
          Projetos, checklist de aprovação e timeline em um só lugar — com inteligência operacional para reduzir retrabalho, risco e atraso.
        </p>
        <div className="actions">
          <Link className="btn" href={token ? "/architech/new" : "/signup"}>Iniciar Diagnóstico da Loja</Link>
          <Link className="btn secondary" href="/login">Já tenho acesso</Link>
        </div>
      </section>

      <section className="grid">
        <div className="card">
          <h3>Checklist Técnico</h3>
          <p>Transforme o manual do shopping em checklist operacional com status, responsáveis e evidências.</p>
        </div>
        <div className="card">
          <h3>Timeline de Implantação</h3>
          <p>Etapas padrão (briefing → entrega) com prazos e alertas de atraso.</p>
        </div>
        <div className="card">
          <h3>Visão Executiva</h3>
          <p>Risco, pendências críticas e próximos passos — sem ruído.</p>
        </div>
      </section>

      <div className="footer">
        Arquitech • Powered by Orkio • © {new Date().getFullYear()}
      </div>
    </div>
  );
}
