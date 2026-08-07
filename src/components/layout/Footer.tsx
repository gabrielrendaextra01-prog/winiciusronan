import Link from "next/link";
import { Phone, MapPin } from "lucide-react";

const Instagram = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-bg-darker pt-20 pb-10 border-t border-white/5" id="contato">
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div>
          <Link href="#" className="text-2xl font-bold tracking-tighter text-white block mb-6">
            WINICIUS<span className="text-[var(--color-brand-red)]">RONAN</span>
          </Link>
          <p className="text-text-secondary mb-6 leading-relaxed">
            Especialista em Boxe e Condicionamento Físico. Transformando vidas através da disciplina e da alta performance.
          </p>
<div className="flex space-x-4">
            <a href="https://instagram.com/_winicius_ronann" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-[var(--color-brand-red)] transition-colors">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        {/* Links Rápidos */}
        <div>
          <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Links Rápidos</h3>
          <ul className="space-y-3">
            <li><Link href="/sobre" className="text-text-secondary hover:text-[var(--color-brand-red)] transition-colors">Sobre</Link></li>
            <li><Link href="/modalidades" className="text-text-secondary hover:text-[var(--color-brand-red)] transition-colors">Modalidades</Link></li>
            <li><Link href="/planos" className="text-text-secondary hover:text-[var(--color-brand-red)] transition-colors">Planos</Link></li>
            <li><Link href="/planos#faq" className="text-text-secondary hover:text-[var(--color-brand-red)] transition-colors">Dúvidas Frequentes</Link></li>
          </ul>
        </div>

        {/* Contato */}
        <div>
          <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Contato</h3>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3 text-text-secondary">
              <Phone className="w-5 h-5 text-[var(--color-brand-red)] flex-shrink-0 mt-0.5" />
              <a href="https://wa.me/5562999507936" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-brand-red)] transition-colors">
                +55 62 99950-7936
              </a>
            </li>
            <li className="flex items-start space-x-3 text-text-secondary">
              <MapPin className="w-5 h-5 text-[var(--color-brand-red)] flex-shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <a href="https://maps.google.com/?q=Gym+Pop%C3%B3+M%C3%A3o+de+Pedra+Academia+de+Boxe" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-brand-red)] transition-colors">
                  Gym Popó Mão de Pedra | Academia de Boxe
                </a>
                <a href="https://waze.com/ul?q=Gym+Pop%C3%B3+M%C3%A3o+de+Pedra+Academia+de+Boxe" target="_blank" rel="noopener noreferrer" className="text-xs text-text-muted hover:text-[var(--color-brand-red)] transition-colors">
                  Abrir no Waze
                </a>
              </div>
            </li>
          </ul>
        </div>

        {/* Horários */}
        <div>
          <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Horários</h3>
          <ul className="space-y-3 text-text-secondary">
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Seg - Sex:</span>
              <span className="text-white">06:00 - 22:00</span>
            </li>
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Sábado:</span>
              <span className="text-white">08:00 - 14:00</span>
            </li>
            <li className="flex justify-between pb-2">
              <span>Domingo:</span>
              <span className="text-[var(--color-brand-red)]">Fechado</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center text-sm text-text-muted">
        <p>© {new Date().getFullYear()} Winicius Ronan Personal Fight. Todos os direitos reservados.</p>
        <p className="mt-2 md:mt-0">Desenvolvido por <span className="text-white font-semibold">Agência Domus</span>.</p>
      </div>
    </footer>
  );
}
