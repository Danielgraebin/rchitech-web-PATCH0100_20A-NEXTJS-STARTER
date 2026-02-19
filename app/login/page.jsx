"use client";
import { useState } from "react";
import Link from "next/link";
import { login, setToken } from "../../lib/auth";

export default function LoginPage() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");

  const tenant = process.env.NEXT_PUBLIC_TENANT_DEFAULT || "public";

  async function onSubmit(e){
    e.preventDefault();
    setError("");
    setLoading(true);
    try{
      const data = await login({ tenant, email, password });
      const token = data.access_token || data.token || data.accessToken;
      if(!token) throw new Error("Token não retornado pela API");
      setToken(token);
      window.location.href="/architech/new";
    }catch(err){
      setError(err.message || "Falha no login");
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="nav">
        <div className="brand">Arquitech <span className="badge">Powered by Orkio</span></div>
        <Link className="badge" href="/">Voltar</Link>
      </div>

      <form className="form" onSubmit={onSubmit}>
        <div className="topbar">
          <h2 style={{margin:0}}>Entrar</h2>
          <span className="badge">Tenant: {tenant}</span>
        </div>

        <label className="label">Email</label>
        <input className="input" value={email} onChange={e=>setEmail(e.target.value)} type="email" required />

        <label className="label">Senha</label>
        <input className="input" value={password} onChange={e=>setPassword(e.target.value)} type="password" required />

        {error ? <div className="small" style={{color:"#b91c1c"}}>{error}</div> : null}

        <div className="actions" style={{marginTop:14}}>
          <button className="btn" disabled={loading}>{loading ? "Entrando..." : "Entrar"}</button>
          <Link className="btn secondary" href="/signup">Criar conta</Link>
        </div>

        <div className="small">Ao entrar, você será direcionado ao wizard de criação do primeiro projeto.</div>
      </form>
    </div>
  );
}
