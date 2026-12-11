import { Header } from '@/components/store/Header';
import { Footer } from '@/components/store/Footer';
import { CROCA_BRAND, CROCA_FAQ } from '@/data/crocaProducts';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 py-12 md:py-16 w-full">
        <div className="text-center mb-10 space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Central de Ajuda Crocá
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Perguntas Frequentes
          </h1>
          <p className="text-sm text-muted-foreground">
            Tire suas dúvidas sobre liofilização, conservação, sabores, kits com desconto progressivo e envio via Correios Grátis.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-3">
          {CROCA_FAQ.map((item, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-border rounded-lg px-4 bg-white"
            >
              <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 bg-muted/40 border border-border rounded-xl p-6 text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            Ainda tem dúvidas? Fale com a equipe oficial da Crocá:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium text-foreground">
            <a href={`mailto:${CROCA_BRAND.contactEmail}`} className="hover:underline">
              {CROCA_BRAND.contactEmail}
            </a>
            <span>·</span>
            <a href={`mailto:${CROCA_BRAND.salesEmail}`} className="hover:underline">
              {CROCA_BRAND.salesEmail}
            </a>
            <span>·</span>
            <a
              href={`https://wa.me/${CROCA_BRAND.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              WhatsApp {CROCA_BRAND.whatsapp}
            </a>
            <span>·</span>
            <span>Tel. {CROCA_BRAND.phone}</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
