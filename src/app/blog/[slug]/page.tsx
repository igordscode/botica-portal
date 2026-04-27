import Link from "next/link";

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-white">
      
      {/* Hero do Artigo */}
      <section className="relative w-full pt-40 pb-24 flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 container mx-auto px-6 lg:px-8 max-w-4xl text-center">
          <Link href="/blog" className="inline-block mb-8 text-primary font-medium hover:opacity-80 transition-opacity">
            ← Voltar para o Journal
          </Link>
          
          <div className="flex justify-center mb-6">
            <span className="px-4 py-1.5 bg-white text-primary border border-primary/20 shadow-sm text-xs font-bold uppercase tracking-widest rounded-full">
              Longevidade
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-8 font-serif">
            Como a saúde mitocondrial define o seu ritmo de envelhecimento
          </h1>
          
          <div className="flex items-center justify-center gap-4 text-foreground/60 text-sm">
            <span>Por <strong>Dra. Sofia Maestro</strong></span>
            <span>•</span>
            <span>12 Abril, 2026</span>
            <span>•</span>
            <span>4 min de leitura</span>
          </div>
        </div>
      </section>

      {/* Conteúdo do Artigo */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
          
          <div className="prose prose-lg prose-zinc max-w-none">
            <p className="text-xl text-foreground/80 leading-relaxed font-medium mb-8">
              A busca por uma vida longa e saudável não se resume apenas a "evitar doenças", mas sim a otimizar as engrenagens mais profundas do nosso corpo. E quando falamos de energia celular, as estrelas indiscutíveis são as mitocôndrias.
            </p>
            
            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">As usinas de energia do corpo</h2>
            <p className="mb-6 text-foreground/70 leading-relaxed">
              As mitocôndrias são organelas presentes em quase todas as células do nosso corpo. Sua principal função é gerar a maior parte do suprimento de adenosina trifosfato (ATP), usada como fonte de energia celular. Com o passar dos anos, a eficiência dessas usinas tende a cair devido ao estresse oxidativo.
            </p>

            <div className="p-8 my-10 bg-accent rounded-3xl border border-primary/10">
              <h3 className="text-xl font-bold text-primary-dark mb-3">Protocolo de Base</h3>
              <p className="text-foreground/80 mb-0">
                A suplementação magistral de precisão atua exatamente aqui. Ativos como a <strong>Coenzima Q10 (Ubiquinol)</strong>, <strong>PQQ (Pirroloquinolina Quinona)</strong> e o <strong>Resveratrol Trans</strong> têm mostrado grande eficácia na biogênese mitocondrial (criação de novas mitocôndrias) e na proteção contra radicais livres.
              </p>
            </div>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Integração Prática</h2>
            <p className="mb-6 text-foreground/70 leading-relaxed">
              Um protocolo de longevidade não é um pacote fechado. O seu médico prescritor precisa avaliar fatores como marcadores inflamatórios, qualidade do sono e nível de atividade física para dosar corretamente esses ativos. 
            </p>
            <p className="mb-6 text-foreground/70 leading-relaxed">
              Na Botica Guaraní, nossos farmacêuticos garantem a pureza e a combinação ideal dos ativos (como unir a CoQ10 a um veículo lipofílico para máxima absorção), entregando exatamente o que o seu corpo precisa para manter as células jovens.
            </p>
          </div>

          <hr className="my-16 border-border/50" />

          {/* CTA / Lead Capture */}
          <div className="bg-primary text-white p-10 rounded-3xl text-center shadow-2xl shadow-primary/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4 font-serif">Gostaria de saber mais sobre este protocolo?</h3>
              <p className="text-white/80 mb-8 max-w-xl mx-auto">
                Nosso agente inteligente pode conectar você com um farmacêutico especialista ou enviar as lâminas técnicas para o seu médico.
              </p>
              <button className="px-8 py-4 bg-white text-primary rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl">
                Falar com BoticAI no WhatsApp
              </button>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
