import { Header } from '@/components/store/Header';
import { Footer } from '@/components/store/Footer';
import { CROCA_BRAND } from '@/data/crocaProducts';
import { Package, RotateCcw, Clock, Mail, CheckCircle, AlertCircle, Truck, CreditCard, ShieldCheck, MessageCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function ExchangesReturns() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto px-4 py-12 md:py-16 w-full">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trocas e Devoluções
          </h1>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            Sua satisfação com os pacotes Crocá é prioridade. Confira nossa política de trocas, devoluções e garantia de qualidade.
          </p>
        </div>

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <RotateCcw className="w-7 h-7 text-accent" />
            </div>
            <h3 className="font-bold text-2xl text-foreground mb-1">7 dias</h3>
            <p className="text-muted-foreground text-sm">para devolução por arrependimento (Art. 49 CDC)</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-7 h-7 text-accent" />
            </div>
            <h3 className="font-bold text-2xl text-foreground mb-1">Lacrado</h3>
            <p className="text-muted-foreground text-sm">pacotes 250 g selados e intactos para troca</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-7 h-7 text-accent" />
            </div>
            <h3 className="font-bold text-2xl text-foreground mb-1">100% Garantido</h3>
            <p className="text-muted-foreground text-sm">reposição sem custo em caso de avaria no transporte</p>
          </div>
        </div>

        {/* Seções Detalhadas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Devolução */}
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-destructive/10 rounded-lg">
                <RotateCcw className="w-5 h-5 text-destructive" />
              </div>
              <h2 className="text-xl font-bold text-foreground">Direito de Arrependimento</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-muted-foreground mt-1 flex-shrink-0" />
                <p className="text-muted-foreground text-sm">
                  <strong className="text-foreground">Prazo:</strong> Até 7 dias corridos após o recebimento do pedido.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CreditCard className="w-4 h-4 text-muted-foreground mt-1 flex-shrink-0" />
                <p className="text-muted-foreground text-sm">
                  <strong className="text-foreground">Reembolso:</strong> Estorno integral via Pix em até 5 dias úteis ou na fatura do cartão de crédito.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-muted-foreground mt-1 flex-shrink-0" />
                <p className="text-muted-foreground text-sm">
                  <strong className="text-foreground">Logística reversa:</strong> Código de postagem gratuito nos Correios.
                </p>
              </div>
            </div>
          </div>

          {/* Avaria ou divergência */}
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-accent/10 rounded-lg">
                <Package className="w-5 h-5 text-accent" />
              </div>
              <h2 className="text-xl font-bold text-foreground">Avaria ou Sabor Divergente</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-muted-foreground mt-1 flex-shrink-0" />
                <p className="text-muted-foreground text-sm">
                  <strong className="text-foreground">Conferência:</strong> Caso o pacote chegue violado, amassado ou com sabor diferente do comprado, fale conosco imediatamente.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-muted-foreground mt-1 flex-shrink-0" />
                <p className="text-muted-foreground text-sm">
                  <strong className="text-foreground">Atendimento rápido:</strong> Envie o número do pedido e uma foto do produto pelo WhatsApp ou e-mail para reposição prioritária.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-muted-foreground mt-1 flex-shrink-0" />
                <p className="text-muted-foreground text-sm">
                  <strong className="text-foreground">Reenvio gratuito:</strong> Despachamos um novo pacote de São Paulo – SP em até 24h úteis sem custo adicional.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Condições */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            Condições para troca e devolução de alimentos
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-accent/5 border border-accent/20 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-accent" />
                <h3 className="font-semibold text-foreground">Aceito</h3>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 flex-shrink-0" />
                  Embalagem stand-up de 250 g original e lacrada (para devolução por arrependimento)
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 flex-shrink-0" />
                  Solicitação dentro do prazo legal de 7 dias corridos após o recebimento
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 flex-shrink-0" />
                  Qualquer divergência de sabor, lote ou avaria de transporte devidamente registrada
                </li>
              </ul>
            </div>

            <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-destructive" />
                <h3 className="font-semibold text-foreground">Não aceito (salvo vício/defeito)</h3>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 bg-destructive rounded-full mt-1.5 flex-shrink-0" />
                  Pacote aberto ou parcialmente consumido sem indício de defeito de qualidade
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 bg-destructive rounded-full mt-1.5 flex-shrink-0" />
                  Armazenamento inadequado após abertura (exposição prolongada a calor ou umidade)
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 bg-destructive rounded-full mt-1.5 flex-shrink-0" />
                  Solicitação fora do prazo regulamentar
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            Dúvidas sobre devoluções
          </h2>

          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-b border-border px-6">
                <AccordionTrigger className="text-left font-medium">
                  Como faço para solicitar uma troca ou devolução?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Envie um e-mail para {CROCA_BRAND.salesEmail} ou uma mensagem no WhatsApp {CROCA_BRAND.whatsapp} informando o número do pedido, seu CPF e o motivo da solicitação.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border-b border-border px-6">
                <AccordionTrigger className="text-left font-medium">
                  Quanto tempo leva para receber o reembolso?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Após o recebimento e conferência da devolução em nosso centro de distribuição em São Paulo – SP, o reembolso via Pix ocorre em até 5 dias úteis e, no cartão de crédito, segue o prazo da operadora (até 2 faturas).
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="px-6">
                <AccordionTrigger className="text-left font-medium">
                  O chocolate derreteu no transporte. O que fazer?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Nossas embalagens seladas são preparadas para proteger o produto, mas caso ocorra qualquer problema relacionado ao transporte, envie uma foto pelo WhatsApp {CROCA_BRAND.whatsapp} que providenciaremos a solução rapidamente.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Contato */}
        <section className="bg-muted/50 border border-border rounded-xl p-8 text-center space-y-4">
          <h3 className="text-xl font-bold text-foreground">
            Precisa abrir uma solicitação?
          </h3>
          <p className="text-sm text-muted-foreground">
            {CROCA_BRAND.legalName} · CNPJ {CROCA_BRAND.cnpj}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${CROCA_BRAND.salesEmail}`}
              className="inline-flex items-center gap-2 bg-zinc-900 text-white font-semibold px-6 py-3 rounded-lg hover:bg-zinc-800 transition-colors text-sm"
            >
              <Mail className="w-4 h-4" />
              {CROCA_BRAND.salesEmail}
            </a>
            <a
              href={`https://wa.me/${CROCA_BRAND.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-border bg-white text-foreground font-semibold px-6 py-3 rounded-lg hover:bg-muted transition-colors text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp {CROCA_BRAND.whatsapp}
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
