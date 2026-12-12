import { Header } from '@/components/store/Header';
import { Footer } from '@/components/store/Footer';
import { CROCA_BRAND, FREEZE_DRYING_STEPS } from '@/data/crocaProducts';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 py-12 md:py-16 space-y-12">
        <div className="text-center space-y-3">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Sobre a Marca
          </p>
          <img
            src="/images/croca/logo-croca.svg"
            alt="Crocá"
            className="h-9 md:h-11 mx-auto"
          />
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
            Morango inteiro liofilizado e crocante, envolto em uma casquinha fina de chocolate. Fruta de verdade em pacotes selados de 250 g com 7 sabores oficiais.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-border bg-white">
          <img
            src="/images/croca/detalhe-textura.webp"
            alt="Morangos inteiros liofilizados cobertos com chocolate Crocá — produto real por dentro"
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="text-muted-foreground max-w-3xl mx-auto space-y-4 text-sm md:text-base leading-relaxed">
          <p className="text-foreground font-medium">
            A <strong>Crocá</strong> transforma morangos inteiros selecionados no ponto certo de maturação em uma experiência leve, crocante e prática para levar para qualquer lugar.
          </p>
          <p>
            Diferente de frutas cristalizadas ou desidratadas em forno, o processo de liofilização retira a água do morango por sublimação a frio. Assim, a fruta preserva cor, aroma, formato inteiro e textura aerada, recebendo em seguida o drageado artesanal de chocolate nos sabores Ao Leite, Branco, Rubi, Limão Siciliano, 70% Cacau e nas versões Preto e Branco Zero Açúcar &amp; Vegano.
          </p>
          <p>
            Todos os pedidos são despachados em até 24 horas úteis diretamente de São Paulo – SP com <strong>Correios Grátis para todo o Brasil</strong>.
          </p>
        </div>

        {/* Processo em 4 etapas */}
        <section className="space-y-6">
          <h2 className="text-xl md:text-2xl font-bold text-foreground text-center">
            Como nasce cada pacote Crocá
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FREEZE_DRYING_STEPS.map((step) => (
              <div key={step.step} className="bg-card border border-border rounded-xl p-5 space-y-2">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-zinc-900 text-white text-xs font-bold">
                  {step.step}
                </span>
                <h3 className="font-semibold text-foreground">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dados oficiais */}
        <section className="bg-muted/40 border border-border rounded-xl p-6 space-y-3 text-sm text-muted-foreground">
          <h2 className="text-base font-bold text-foreground">Dados Oficiais e Atendimento</h2>
          <p className="font-medium text-foreground">
            {CROCA_BRAND.legalName} · CNPJ {CROCA_BRAND.cnpj}
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-foreground" />
            <span>{CROCA_BRAND.address}</span>
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a href={`mailto:${CROCA_BRAND.contactEmail}`} className="inline-flex items-center gap-1.5 text-foreground hover:underline">
              <Mail className="w-4 h-4" />
              {CROCA_BRAND.contactEmail}
            </a>
            <a href={`mailto:${CROCA_BRAND.salesEmail}`} className="inline-flex items-center gap-1.5 text-foreground hover:underline">
              <Mail className="w-4 h-4" />
              {CROCA_BRAND.salesEmail}
            </a>
            <a
              href={`https://wa.me/${CROCA_BRAND.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground hover:underline"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp {CROCA_BRAND.whatsapp}
            </a>
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <Phone className="w-4 h-4" />
              {CROCA_BRAND.phone}
            </span>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
