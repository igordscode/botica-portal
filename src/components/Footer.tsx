export default function Footer() {
  return (
    <footer className="w-full bg-zinc-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-2xl font-serif font-bold italic text-primary-light mb-4">Botica Guaraní</h4>
            <p className="text-zinc-400 max-w-sm mb-6">
              O seu ecossistema de saúde magistral. Unimos a tradição da personalização com a precisão da ciência e tecnologia de ponta.
            </p>
          </div>
          
          <div>
            <h5 className="font-bold text-lg mb-4 text-zinc-100">Portal</h5>
            <ul className="flex flex-col gap-3 text-zinc-400">
              <li><a href="#" className="hover:text-primary-light transition-colors">Início</a></li>
              <li><a href="#protocolos" className="hover:text-primary-light transition-colors">Protocolos</a></li>
              <li><a href="#" className="hover:text-primary-light transition-colors">Blog de Conteúdo</a></li>
              <li><a href="#" className="hover:text-primary-light transition-colors">Sobre Nós</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-4 text-zinc-100">Área Médica</h5>
            <ul className="flex flex-col gap-3 text-zinc-400">
              <li><a href="/portal-cientifico" className="hover:text-primary-light transition-colors">Portal do Prescritor</a></li>
              <li><a href="#" className="hover:text-primary-light transition-colors">Caderno de Protocolos</a></li>
              <li><a href="#" className="hover:text-primary-light transition-colors">Apoio Técnico</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row items-center justify-between text-zinc-500 text-sm">
          <p>© {new Date().getFullYear()} Botica Guaraní. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-zinc-300">Termos de Uso</a>
            <a href="#" className="hover:text-zinc-300">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
