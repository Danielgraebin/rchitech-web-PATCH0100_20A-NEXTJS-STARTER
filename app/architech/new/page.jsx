"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { apiFetch, getToken } from "../../../lib/auth";

const segments = ["moda","alimentacao","servicos","tecnologia","outro"];
const workTypes = ["nova","retrofit"];

export default function NewProjectWizard() {
  const [step,setStep]=useState(1);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");

  const [brand_name,setBrand]=useState("");
  const [shopping_name,setShopping]=useState("");
  const [city,setCity]=useState("");
  const [segment,setSegment]=useState("moda");

  const [area_m2,setArea]=useState("");
  const [work_type,setWorkType]=useState("nova");
  const [contract_signed,setContractSigned]=useState(true);
  const [opening_date,setOpeningDate]=useState("");

  // MVP: upload manual/planta ficam como placeholders (dependem do endpoint de upload do Orkio)
  const [manualFile,setManualFile]=useState(null);
  const [plantaFile,setPlantaFile]=useState(null);

  useEffect(() => {
    const t = getToken();
    if (!t) window.location.href="/login";
  }, []);

  const progress = useMemo(() => (step/3)*100, [step]);

  function next() {
    if(step===1){
      if(!brand_name||!shopping_name||!city) return setError("Preencha marca, shopping e cidade.");
    }
    if(step===2){
      const a = Number(area_m2);
      if(!a || a<=0) return setError("Área (m²) inválida.");
      if(!opening_date) return setError("Informe a data de inauguração.");
    }
    setError("");
    setStep(s => Math.min(3,s+1));
  }

  function back(){
    setError("");
    setStep(s => Math.max(1,s-1));
  }

  async function createProject(){
    setError("");
    setLoading(true);
    try{
      const name = `${brand_name} — ${shopping_name}`;
      const payload = {
        brand_name,
        shopping_name,
        city,
        segment,
        area_m2: Number(area_m2),
        work_type,
        contract_signed,
        opening_date,
        name
      };
      const res = await apiFetch("/api/v1/architech/projects", { method:"POST", body: payload });
      const project = res.project || res;
      const projectId = project.id;
      // Upload do manual/planta: integrar quando confirmarmos o endpoint de upload do Orkio PATCH0100_18C.
      // Por enquanto, seguimos para a página do projeto.
      window.location.href = `/architech/${projectId}`;
    }catch(err){
      setError(err.message || "Falha ao criar projeto");
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="nav">
        <div className="brand">Arquitech <span className="badge">Powered by Orkio</span></div>
        <Link className="badge" href="/">Home</Link>
      </div>

      <div className="form">
        <div className="topbar">
          <h2 style={{margin:0}}>Diagnóstico • Novo Projeto</h2>
          <span className="badge">Passo {step}/3</span>
        </div>
        <div style={{height:6,background:"var(--border)",borderRadius:999,overflow:"hidden"}}>
          <div style={{width:`${progress}%`,height:"100%",background:"var(--fg)"}} />
        </div>

        {step===1 && (
          <>
            <label className="label">Nome da marca</label>
            <input className="input" value={brand_name} onChange={e=>setBrand(e.target.value)} />

            <label className="label">Shopping</label>
            <input className="input" value={shopping_name} onChange={e=>setShopping(e.target.value)} />

            <label className="label">Cidade</label>
            <input className="input" value={city} onChange={e=>setCity(e.target.value)} />

            <label className="label">Segmento</label>
            <select className="select" value={segment} onChange={e=>setSegment(e.target.value)}>
              {segments.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </>
        )}

        {step===2 && (
          <>
            <div className="row">
              <div>
                <label className="label">Área (m²)</label>
                <input className="input" value={area_m2} onChange={e=>setArea(e.target.value)} inputMode="decimal" />
              </div>
              <div>
                <label className="label">Tipo de obra</label>
                <select className="select" value={work_type} onChange={e=>setWorkType(e.target.value)}>
                  {workTypes.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <label className="label">Contrato assinado?</label>
            <select className="select" value={contract_signed ? "sim" : "nao"} onChange={e=>setContractSigned(e.target.value==="sim")}>
              <option value="sim">Sim</option>
              <option value="nao">Não</option>
            </select>

            <label className="label">Data prevista de inauguração</label>
            <input className="input" type="date" value={opening_date} onChange={e=>setOpeningDate(e.target.value)} />
          </>
        )}

        {step===3 && (
          <>
            <label className="label">Manual técnico do shopping (PDF) — obrigatório</label>
            <input className="input" type="file" accept="application/pdf" onChange={e=>setManualFile(e.target.files?.[0] || null)} />

            <label className="label">Planta preliminar (opcional)</label>
            <input className="input" type="file" onChange={e=>setPlantaFile(e.target.files?.[0] || null)} />

            <div className="small">
              Upload será integrado ao endpoint de arquivos do Orkio (PATCH0100_18C). Por ora, o projeto será criado e você poderá anexar documentos depois.
            </div>
          </>
        )}

        {error ? <div className="small" style={{color:"#b91c1c"}}>{error}</div> : null}

        <div className="actions" style={{marginTop:14}}>
          {step>1 ? <button className="btn secondary" type="button" onClick={back}>Voltar</button> : null}
          {step<3 ? <button className="btn" type="button" onClick={next}>Próximo</button> : null}
          {step===3 ? <button className="btn" type="button" disabled={loading} onClick={createProject}>{loading ? "Criando..." : "Criar Projeto"}</button> : null}
        </div>
      </div>
    </div>
  );
}
