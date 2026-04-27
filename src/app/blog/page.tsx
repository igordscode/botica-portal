import Link from "next/link";

export default function BlogList() {
  const posts = [
    {
      slug: "mitocondrias-e-longevidade",
      title: "Como a saúde mitocondrial define o seu ritmo de envelhecimento",
      category: "Longevidade",
      date: "12 Abril, 2026",
      excerpt: "Descubra como nutrientes específicos podem otimizar a produção de energia celular e retardar os processos de oxidação.",
      img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop"
    },
    {
      slug: "suplementacao-esportiva",
      title: "O papel do Magnésio na recuperação muscular profunda",
      category: "Performance",
      date: "05 Abril, 2026",
      excerpt: "Por que a escolha do tipo certo de magnésio (quelato, treonato, dimalato) faz toda a diferença para o atleta de alto rendimento.",
      img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop"
    },
    {
      slug: "estresse-e-sono",
      title: "Ciclo Circadiano: Modulando o cortisol com fitoterápicos",
      category: "Saúde Mental",
      date: "28 Março, 2026",
      excerpt: "A relação direta entre picos de estresse e a qualidade do sono profundo, e como a Ashwagandha KSM-66 pode auxiliar nesse eixo.",
      img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        
        {/* Cabeçalho do Blog */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Botica Journal</h1>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground leading-tight mb-6">
            Conhecimento científico em prol do seu bem-estar
          </h2>
          <p className="text-lg text-foreground/70">
            Artigos, estudos e insights dos nossos farmacêuticos sobre longevidade, performance e medicina integrativa.
          </p>
        </div>

        {/* Grid de Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post, i) => (
            <Link href={`/blog/${post.slug}`} key={i} className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-border/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
              {/* Imagem do Post */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10 group-hover:opacity-0 transition-opacity duration-300"></div>
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700" 
                  style={{ backgroundImage: `url(${post.img})` }}
                ></div>
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold uppercase tracking-wider rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Conteúdo do Post */}
              <div className="p-8 flex flex-col flex-1">
                <p className="text-foreground/50 text-sm mb-3">{post.date}</p>
                <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-foreground/70 line-clamp-3 mb-6 flex-1">
                  {post.excerpt}
                </p>
                <div className="text-primary font-medium flex items-center group-hover:text-primary-light">
                  Ler Artigo Completo <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}
