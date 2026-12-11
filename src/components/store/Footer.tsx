import { Link } from '@/lib/router';
import { Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { CROCA_BRAND } from '@/data/crocaProducts';

const shopLinks = [
  { label: '7 Sabores (250 g)', href: '/produtos?type=sabores' },
  { label: 'Kits até 20% OFF', href: '/produtos?type=kits' },
  { label: 'Zero Açúcar & Vegano', href: '/produtos?type=zero' },
  { label: 'Degustação 7 Sabores', href: '/produto/kit-degustacao-7-sabores' },
];

const helpLinks = [
  { label: 'Perguntas frequentes', href: '/faq' },
  { label: 'Trocas e devoluções', href: '/trocas' },
  { label: 'Rastrear pedido', href: '/rastreio' },
  { label: 'Política de privacidade', href: '/privacidade' },
  { label: 'Termos de uso', href: '/termos' },
];

export function Footer() {
  return (
    <footer className="bg-[#140F0E] text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Logo inverted className="h-8 w-auto" />
            <p className="text-xs text-neutral-300 leading-relaxed">
              Morango inteiro liofilizado coberto de chocolate, em 7 sabores oficiais, vendido em pacotes selados de 250 g.
            </p>
            <p className="text-xs text-neutral-400">
              Correios Grátis para todo o Brasil · Despacho de São Paulo – SP em até 24h úteis.
            </p>
          </div>

          {/* Loja */}
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4 font-semibold">
              Loja Crocá
            </p>
            <ul className="space-y-2.5">
              {shopLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-sm text-neutral-300 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ajuda */}
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4 font-semibold">
              Ajuda & Políticas
            </p>
            <ul className="space-y-2.5">
              {helpLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-sm text-neutral-300 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato Oficial */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4 font-semibold">
              Atendimento Oficial
            </p>
            <div className="space-y-2.5 text-sm text-neutral-300">
              <a
                href={`mailto:${CROCA_BRAND.contactEmail}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>{CROCA_BRAND.contactEmail}</span>
              </a>
              <a
                href={`mailto:${CROCA_BRAND.salesEmail}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>{CROCA_BRAND.salesEmail}</span>
              </a>
              <a
                href={`https://wa.me/${CROCA_BRAND.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp: {CROCA_BRAND.whatsapp}</span>
              </a>
              <a
                href="tel:+551132715444"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>Telefone: {CROCA_BRAND.phone}</span>
              </a>
              <p className="flex items-start gap-2 text-xs text-neutral-400 pt-1">
                <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                <span>{CROCA_BRAND.address}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-neutral-800 py-5 px-4 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col gap-1.5 text-xs text-neutral-400">
          <p>
            © {new Date().getFullYear()} {CROCA_BRAND.name}. Todos os direitos reservados. |{' '}
            <Link to="/termos" className="hover:text-white transition-colors">
              Termos de uso
            </Link>{' '}
            |{' '}
            <Link to="/privacidade" className="hover:text-white transition-colors">
              Política de privacidade
            </Link>
          </p>
          <p className="text-neutral-500">
            {CROCA_BRAND.legalName} · CNPJ {CROCA_BRAND.cnpj} · {CROCA_BRAND.address}
          </p>
        </div>
      </div>
    </footer>
  );
}
