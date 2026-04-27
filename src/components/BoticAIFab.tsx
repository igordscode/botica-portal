'use client';

import { useState } from 'react';

export default function BoticAIFab() {
  const [isHovered, setIsHovered] = useState(false);

  // Link do WhatsApp que direciona para o número integrado com o n8n
  // O número foi pego do contexto global do projeto
  const whatsappUrl = "https://wa.me/554599999999?text=Ol%C3%A1%21+Gostaria+de+saber+mais+sobre+os+protocolos+da+Botica+Guaran%C3%AD.";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end justify-end flex-col">
      {/* Tooltip */}
      <div 
        className={`mb-4 px-4 py-3 bg-white rounded-2xl shadow-xl shadow-primary/10 border border-border/50 transition-all duration-300 origin-bottom-right ${
          isHovered ? 'scale-100 opacity-100' : 'scale-75 opacity-0 pointer-events-none'
        }`}
      >
        <p className="text-sm font-medium text-foreground">
          Olá! Sou o <span className="font-bold text-primary">BoticAI</span>.<br/>Posso ajudar com algum protocolo?
        </p>
      </div>

      {/* Button */}
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/30 hover:bg-primary-light transition-all duration-300 hover:scale-110 relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <span className="absolute inset-0 rounded-full border border-white/20 animate-ping opacity-75"></span>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="28" 
          height="28" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </a>
    </div>
  );
}
