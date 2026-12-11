import { Header } from '@/components/store/Header';
import { Footer } from '@/components/store/Footer';
import { CROCA_BRAND } from '@/data/crocaProducts';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 py-12 md:py-16 w-full">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          Política de Privacidade
        </h1>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            A <strong className="text-foreground">Crocá</strong> ({CROCA_BRAND.legalName}, CNPJ {CROCA_BRAND.cnpj}, sediada em {CROCA_BRAND.address}) valoriza a privacidade e a segurança dos dados de seus clientes. Esta política explica como coletamos, utilizamos e protegemos suas informações ao navegar e comprar em nossa loja virtual, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">1. Dados Coletados</h2>
            <p>
              Coletamos apenas os dados necessários para processar pedidos, emitir nota fiscal eletrônica, realizar entregas via Correios e prestar atendimento ao cliente: nome completo, e-mail, telefone/WhatsApp, CPF e endereço de entrega.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">2. Segurança nos Pagamentos</h2>
            <p>
              Todas as transações são protegidas por criptografia SSL e processadas diretamente pela nossa gateway de pagamentos. Não armazenamos números completos ou códigos de segurança de cartões de crédito em nossos servidores.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">3. Seus Direitos (LGPD)</h2>
            <p>
              Você pode solicitar acesso, correção ou exclusão dos seus dados pessoais a qualquer momento através do e-mail{' '}
              <a href={`mailto:${CROCA_BRAND.contactEmail}`} className="text-primary hover:underline font-medium">
                {CROCA_BRAND.contactEmail}
              </a>{' '}
              ou pelo telefone {CROCA_BRAND.phone}.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
