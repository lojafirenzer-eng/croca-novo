import { Header } from '@/components/store/Header';
import { Footer } from '@/components/store/Footer';
import { CROCA_BRAND } from '@/data/crocaProducts';

export default function TermsOfUse() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 py-12 md:py-16 w-full">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          Termos de Uso e Contrato de Compra e Venda
        </h1>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            Bem-vindo à loja oficial da <strong className="text-foreground">Crocá</strong>, operada por <strong className="text-foreground">{CROCA_BRAND.legalName}</strong> (CNPJ {CROCA_BRAND.cnpj}), com sede em {CROCA_BRAND.address}. Ao acessar e realizar compras em nosso site, você concorda com as condições descritas neste documento. Para esclarecimentos adicionais, entre em contato pelo e-mail{' '}
            <a href={`mailto:${CROCA_BRAND.contactEmail}`} className="text-primary hover:underline">
              {CROCA_BRAND.contactEmail}
            </a>.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">1. Produtos, Kits e Preços</h2>
            <p>
              Cada pacote Crocá contém 250 g de morangos inteiros liofilizados cobertos com chocolate pelo valor unitário de R$ 35,89, com o mesmo preço no Pix ou parcelado em até 5x sem juros no cartão de crédito. Os kits oferecem descontos progressivos reais de 5% (2 pacotes), 10% (3 pacotes), 15% (5 pacotes) e 20% (7 pacotes) calculados diretamente sobre o valor unitário.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">2. Envios e Prazos</h2>
            <p>
              Todos os pedidos são despachados em até 24 horas úteis após a confirmação do pagamento, saindo de São Paulo – SP. Oferecemos Correios Grátis (Envio Econômico, 11 a 14 dias úteis) para todo o Brasil, além de modalidades opcionais Correios SEDEX e Correios Expresso informadas no checkout.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">3. Trocas, Devoluções e Atendimento</h2>
            <p>
              Conforme o Código de Defesa do Consumidor, o cliente pode solicitar devolução por arrependimento em até 7 dias corridos após o recebimento (com a embalagem original lacrada) ou acionar nossa garantia em caso de avaria ou divergência pelo e-mail{' '}
              <a href={`mailto:${CROCA_BRAND.salesEmail}`} className="text-primary hover:underline">
                {CROCA_BRAND.salesEmail}
              </a>{' '}
              ou WhatsApp {CROCA_BRAND.whatsapp}.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
