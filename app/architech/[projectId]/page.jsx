"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch, getToken } from "../../../lib/auth";

export default function ProjectPage({ params }) {
  const { projectId } = params;
  const [project,setProject]=useState(null);
  const [error,setError]=useState("");

  useEffect(() => {
    const t = getToken();
    if (!t) window.location.href="/login";
  }, []);

  useEffect(() => {
    (async () => {
      try{
        const data = await apiFetch(`/api/v1/architech/projects/${projectId}`);
        setProject(data.project || data);
      }catch(err){
        setError(err.message || "Falha ao carregar projeto");
      }
    })();
  }, [projectId]);

  return (
    <div className="container">
      <div className="nav">
        <div className="brand">Arquitech <span className="badge">Powered by Orkio</span></div>
        <div style={{display:"flex",gap:10}}>
          <Link className="badge" href="/architech/new">Novo Projeto</Link>
          <Link className="badge" href="/">Home</Link>
        </div>
      </div>

      {!project && !error ? <div className="form">Carregando...</div> : null}
      {error ? <div className="form" style={{color:"#b91c1c"}}>{error}</div> : null}

      {project ? (
        <div className="form">
          <div className="topbar">
            <h2 style={{margin:0}}>{project.name || "Projeto"}</h2>
            <span className="badge">Status: {project.status || "—"}</span>
          </div>

          <div className="kpi">
            <span className="pill">Shopping: {project.shopping_name || "—"}</span>
            <span className="pill">Cidade: {project.city || "—"}</span>
            <span className="pill">Área: {project.area_m2 || "—"} m²</span>
            <span className="pill">Inauguração: {project.opening_date || "—"}</span>
          </div>

          <div className="small">
            Próximo passo: implementar Overview premium + Checklist + Timeline completos (fase C).
          </div>
        </div>
      ) : null}
    </div>
  );
}
