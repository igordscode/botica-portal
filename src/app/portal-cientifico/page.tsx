import Link from "next/link";

export default function PortalCientificoLogin() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-accent relative overflow-hidden">
      
      {/* Elementos Decorativos */}
      <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-secondary/15 blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-md p-8 md:p-12 bg-white/80 backdrop-blur-xl rounded-3xl border border-white shadow-2xl">
        
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-4 text-primary font-bold text-xl hover:opacity-80 transition-opacity">
            ← Voltar
          </Link>
          <h1 className="text-3xl font-bold text-foreground font-serif">Portal Científico</h1>
          <p className="text-foreground/60 mt-2">Acesso exclusivo para prescritores parceiros.</p>
        </div>

        <form className="flex flex-col gap-5">
          <div>
            <label htmlFor="crm" className="block text-sm font-medium text-foreground/80 mb-1">CRM / CRN</label>
            <input 
              type="text" 
              id="crm" 
              className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              placeholder="Ex: 123456-SP"
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-foreground/80 mb-1">Senha de Acesso</label>
            <input 
              type="password" 
              id="password" 
              className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              placeholder="••••••••"
            />
          </div>

          <div className="flex items-center justify-between mt-1 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-border text-primary focus:ring-primary" />
              <span className="text-foreground/70">Lembrar-me</span>
            </label>
            <a href="#" className="text-primary hover:underline font-medium">Esqueci a senha</a>
          </div>

          {/* Botão de Login simulado que leva para o dashboard */}
          <Link 
            href="/portal-cientifico/dashboard" 
            className="w-full mt-4 py-4 bg-primary text-white rounded-xl font-medium text-center hover:bg-primary-light transition-all shadow-lg shadow-primary/20 hover:-translate-y-0.5"
          >
            Acessar Caderno de Protocolos
          </Link>
        </form>

        <div className="mt-8 pt-6 border-t border-border/50 text-center">
          <p className="text-sm text-foreground/60">
            Ainda não é um prescritor parceiro? <br/>
            <a href="#" className="text-primary font-medium hover:underline mt-1 inline-block">Solicitar credenciamento</a>
          </p>
        </div>
      </div>
    </main>
  );
}
