import Link from "next/link";

export default function DashboardPortal() {
  return (
    <main className="min-h-screen bg-accent/30 pt-24 pb-12">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        
        {/* Cabeçalho do Dashboard */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
          <div>
            <h1 className="text-3xl font-bold font-serif text-primary-dark">Bem-vindo, Dr. Augusto</h1>
            <p className="text-foreground/60 mt-1">CRM: 123456-SP • Acesso Prescritor</p>
          </div>
          <div className="flex gap-3">
            <button className="px-5 py-2.5 bg-white border border-border rounded-xl text-sm font-medium hover:bg-zinc-50 transition-colors shadow-sm">
              Falar com Farmacêutico
            </button>
            <Link href="/" className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-light transition-colors shadow-md shadow-primary/20">
              Sair
            </Link>
          </div>
        </div>

        {/* Estatísticas / Ações Rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-border/50 shadow-sm">
            <h3 className="text-foreground/60 text-sm font-medium mb-2">Protocolos Salvos</h3>
            <p className="text-4xl font-bold text-primary">12</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-border/50 shadow-sm">
            <h3 className="text-foreground/60 text-sm font-medium mb-2">Pedidos em Andamento</h3>
            <p className="text-4xl font-bold text-secondary">3</p>
          </div>
          <div className="bg-primary p-6 rounded-2xl shadow-lg shadow-primary/20 flex flex-col justify-center items-start text-white relative overflow-hidden group cursor-pointer">
            <div className="absolute right-[-10%] top-[-10%] w-24 h-24 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-500" />
            <h3 className="text-lg font-bold mb-1 relative z-10">Novo Protocolo</h3>
            <p className="text-white/80 text-sm relative z-10">Gerar formulação personalizada →</p>
          </div>
        </div>

        {/* Caderno de Protocolos */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Caderno de Protocolos Base</h2>
          
          <div className="bg-white rounded-3xl border border-border/50 shadow-sm overflow-hidden">
            {/* Lista Mockada */}
            {[
              { cat: "Longevidade", name: "Pool Mitocondrial Avançado", v: "v2.1", desc: "CoQ10 + PQQ + Resveratrol em dosagens otimizadas." },
              { cat: "Saúde Mental", name: "Modulação de Cortisol e Sono", v: "v1.4", desc: "Ashwagandha KSM-66 + L-Teanina + Melatonina Fast/Slow." },
              { cat: "Performance", name: "Recuperação Muscular Pós-Treino", v: "v3.0", desc: "Aminoácidos essenciais + Magnésio Quelato." },
            ].map((item, i) => (
              <div key={i} className={`p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-accent/20 transition-colors ${i !== 0 ? 'border-t border-border/40' : ''}`}>
                <div>
                  <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary-light text-xs font-bold uppercase tracking-wider rounded-md mb-2">
                    {item.cat}
                  </span>
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="text-lg font-bold text-foreground">{item.name}</h4>
                    <span className="text-xs bg-zinc-100 text-zinc-500 px-2 py-0.5 rounded-full">{item.v}</span>
                  </div>
                  <p className="text-foreground/60 text-sm">{item.desc}</p>
                </div>
                <button className="px-4 py-2 border border-primary/20 text-primary font-medium text-sm rounded-lg hover:bg-primary/5 transition-colors whitespace-nowrap">
                  Ver Lâmina Técnica
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
