import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
        
        {/* Elemento Decorativo (Círculo Verde Botânico) */}
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-secondary/15 blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 container mx-auto px-6 lg:px-8 text-center flex flex-col items-center">
          
          <div className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium text-primary bg-primary/5 mb-8 border border-primary/20 backdrop-blur-sm">
            <span className="flex w-2 h-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            A Nova Era da Saúde Magistral
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground max-w-4xl mb-6 leading-tight">
            Ciência e Personalização em <span className="text-primary italic font-serif">cada protocolo</span>
          </h1>

          <p className="mt-4 text-lg md:text-xl text-foreground/70 max-w-2xl mb-10 leading-relaxed">
            Somos um ecossistema de saúde integrativo unindo a expertise farmacêutica, tecnologia de ponta e acompanhamento contínuo para o seu bem-estar.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link 
              href="#protocolos" 
              className="px-8 py-4 bg-primary text-white rounded-full font-medium text-lg hover:bg-primary-light transition-all shadow-lg shadow-primary/20 hover:-translate-y-1"
            >
              Conhecer Protocolos
            </Link>
            <Link 
              href="/portal-cientifico" 
              className="px-8 py-4 bg-white/50 text-primary border border-primary/20 backdrop-blur-md rounded-full font-medium text-lg hover:bg-primary/5 transition-all"
            >
              Acesso para Prescritores
            </Link>
          </div>
          
        </div>
      </section>
      
      {/* Manifesto Section */}
      <section className="w-full py-24 bg-white relative">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
            <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">Nosso Manifesto</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              A saúde não é padronizada. <br/>
              <span className="text-primary font-serif italic">Você também não.</span>
            </h3>
            <p className="text-lg text-foreground/70 mb-6">
              Existimos para melhorar a saúde das pessoas com soluções personalizadas e seguras. Unimos ciência, farmacotécnica de precisão e tecnologia para apoiar você e seu médico com protocolos que geram resultados reais.
            </p>
            <div className="flex flex-col gap-4 mt-8">
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mr-4 text-primary font-bold text-xl">1</div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Ciência com Responsabilidade</h4>
                  <p className="text-foreground/60">Decisões baseadas em evidências. Não vendemos atalhos.</p>
                </div>
              </div>
              <div className="flex items-start mt-2">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 mr-4 text-secondary font-bold text-xl">2</div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Acompanhamento Contínuo</h4>
                  <p className="text-foreground/60">Tecnologia (BoticAI) atuando como copiloto na sua jornada de cura.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 relative">
            <div className="aspect-[4/5] rounded-3xl bg-zinc-100 overflow-hidden relative shadow-2xl">
              {/* Espaço para imagem realista depois. Usando gradiente por enquanto */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-primary-light mix-blend-multiply opacity-20 z-10"></div>
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Protocolos / Especialidades Section */}
      <section id="protocolos" className="w-full py-24 bg-background border-t border-border/40">
        <div className="container mx-auto px-6 lg:px-8 text-center max-w-4xl">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Linhas de Cuidado</h2>
          <h3 className="text-4xl font-bold text-foreground mb-16">
            Protocolos desenvolvidos para o seu objetivo
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { title: "Longevidade", desc: "Suplementação avançada para saúde mitocondrial e prevenção.", color: "bg-primary" },
              { title: "Performance Física", desc: "Recuperação, energia e foco para atletas e praticantes.", color: "bg-secondary" },
              { title: "Saúde Mental & Sono", desc: "Manejo de estresse, ansiedade e regulação do ciclo circadiano.", color: "bg-zinc-800" },
            ].map((item, i) => (
              <div key={i} className="group p-8 rounded-3xl bg-white border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                <div className={`w-14 h-14 rounded-2xl ${item.color}/10 mb-6 flex items-center justify-center`}>
                  <div className={`w-6 h-6 rounded-full ${item.color}`}></div>
                </div>
                <h4 className="text-2xl font-bold mb-3">{item.title}</h4>
                <p className="text-foreground/70 mb-6">{item.desc}</p>
                <a href="#" className="font-semibold text-primary group-hover:text-primary-light flex items-center">
                  Ver protocolo <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
