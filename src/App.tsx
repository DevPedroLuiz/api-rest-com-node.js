/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExternalLink, Database, KeyRound, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function App() {
  const currentUrl = window.location.origin;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans flex flex-col items-center justify-center p-4 selection:bg-sky-500/30">
      <div className="max-w-4xl w-full flex flex-col gap-6">
        
        {/* Header/Hero Card */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-50">
             <div className="flex items-center gap-2 text-[10px] uppercase font-mono text-slate-500 bg-slate-950/50 px-2 py-1 rounded border border-slate-800">
               <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Online
             </div>
          </div>

          <div className="w-12 h-12 bg-slate-950 rounded-lg flex items-center justify-center mb-6 border border-slate-800">
            <Database className="w-6 h-6 text-sky-400" />
          </div>
          
          <h1 className="text-3xl font-bold tracking-tight text-white mb-3">
            Node.js REST API Running
          </h1>
          
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
            Sua API REST com Node.js e Express está online e pronta para uso. 
            A arquitetura completa inclui autenticação robusta, validação rigorosa de payloads e arquitetura escalável.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-xl flex items-start gap-4 hover:bg-slate-800/30 transition-colors">
            <div className="w-10 h-10 rounded bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
              <KeyRound className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Segurança</div>
              <h3 className="text-sm font-semibold text-white mb-1">Autenticação JWT</h3>
              <p className="text-xs text-slate-400 font-mono leading-relaxed">Sessões seguras com tokens assinados (RS256/HS256) via jsonwebtoken.</p>
            </div>
          </div>
          
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-xl flex items-start gap-4 hover:bg-slate-800/30 transition-colors">
            <div className="w-10 h-10 rounded bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Tipagem Forte</div>
              <h3 className="text-sm font-semibold text-white mb-1">Validação Zod</h3>
              <p className="text-xs text-slate-400 font-mono leading-relaxed">Checagem de schemas garantindo tipagem forte e payloads válidos.</p>
            </div>
          </div>
          
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-xl flex items-start gap-4 hover:bg-slate-800/30 transition-colors">
            <div className="w-10 h-10 rounded bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Qualidade</div>
              <h3 className="text-sm font-semibold text-white mb-1">Testes Automatizados</h3>
              <p className="text-xs text-slate-400 font-mono leading-relaxed">Camada de testes robusta utilizando Vitest e Supertest integrada.</p>
            </div>
          </div>
          
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-xl flex items-start gap-4 hover:bg-slate-800/30 transition-colors">
            <div className="w-10 h-10 rounded bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
              <Database className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Design de Software</div>
              <h3 className="text-sm font-semibold text-white mb-1">Estrutura Modular</h3>
              <p className="text-xs text-slate-400 font-mono leading-relaxed">Design limpo com separação de controllers, services, middlewares e rotas.</p>
            </div>
          </div>
        </div>

        {/* Action/Swagger Area */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden shadow-xl mt-2">
          <div className="px-5 py-4 bg-slate-900 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Documentação Swagger</h3>
              <p className="text-[10px] font-mono text-slate-500 mt-1">Explore os endpoints interativamente e realize testes</p>
            </div>
            <a
              href={`${currentUrl}/api-docs`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-sky-500/10 text-sky-400 text-xs font-bold rounded border border-sky-500/20 hover:bg-sky-500/20 transition-colors uppercase tracking-widest whitespace-nowrap"
            >
              Acessar /api-docs
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
