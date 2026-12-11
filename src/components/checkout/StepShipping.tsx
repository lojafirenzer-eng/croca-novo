import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import shippingBoxIcon from '@/assets/shipping-box-icon.png';
import correiosLogo from '@/assets/correios-logo.png';
import { formatPrice } from '@/lib/shopify';
import { cn } from '@/lib/utils';

interface CustomerData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  cpf: string;
  cep: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
}

interface DeliveryEstimate {
  dateStart: string;
  dateEnd: string;
}

interface FieldErrors {
  cep?: boolean;
  street?: boolean;
  number?: boolean;
  neighborhood?: boolean;
  city?: boolean;
  state?: boolean;
}

export type ShippingOption = 'free' | 'sedex' | 'express';

export const SHIPPING_COSTS: Record<ShippingOption, number> = {
  free: 0,
  sedex: 18.9,
  express: 29.9,
};

interface StepShippingProps {
  customerData: CustomerData;
  onInputChange: (field: keyof CustomerData, value: string) => void;
  onCepBlur: () => void;
  loadingCep: boolean;
  deliveryEstimate: DeliveryEstimate | null;
  hasFreeShipping: boolean;
  shippingCost: number;
  fieldErrors?: FieldErrors;
  selectedShipping?: ShippingOption;
  onShippingChange?: (option: ShippingOption) => void;
}

export function StepShipping({
  customerData,
  onInputChange,
  onCepBlur,
  loadingCep,
  deliveryEstimate,
  fieldErrors = {},
  selectedShipping = 'free',
  onShippingChange,
}: StepShippingProps) {
  const showOptions = !!(deliveryEstimate && customerData.city);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Address Form */}
      <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-5 h-5 rounded-full bg-foreground text-background text-[10px] font-bold flex items-center justify-center">2</span>
          <h2 className="text-lg font-semibold">Endereço de Entrega</h2>
        </div>
        <p className="text-xs text-muted-foreground mb-6">
          Informe o endereço completo. Despacho em até 24h úteis de São Paulo – SP com Correios Grátis para todo o Brasil.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="cep" className={cn("text-xs text-muted-foreground", fieldErrors.cep && 'text-destructive')}>
              <strong className="text-foreground">CEP</strong> *
            </label>
            <div className="relative">
              <Input
                id="cep"
                value={customerData.cep}
                onChange={(e) => onInputChange('cep', e.target.value)}
                onBlur={onCepBlur}
                placeholder="00000-000"
                maxLength={9}
                className={cn("h-11 border-border/60 bg-[#FAFAFA] placeholder:text-muted-foreground/40", fieldErrors.cep && 'border-destructive focus-visible:ring-destructive')}
              />
              {loadingCep && (
                <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-muted-foreground" />
              )}
            </div>
            {fieldErrors.cep && (
              <p className="text-xs text-destructive">Informe um CEP válido</p>
            )}
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="street" className={cn("text-xs text-muted-foreground", fieldErrors.street && 'text-destructive')}>
              <strong className="text-foreground">Endereço</strong> *
            </label>
            <Input
              id="street"
              value={customerData.street}
              onChange={(e) => onInputChange('street', e.target.value)}
              placeholder="Rua, Avenida..."
              className={cn("h-11 border-border/60 bg-[#FAFAFA] placeholder:text-muted-foreground/40", fieldErrors.street && 'border-destructive focus-visible:ring-destructive')}
            />
            {fieldErrors.street && (
              <p className="text-xs text-destructive">Informe o endereço</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="number" className={cn("text-xs text-muted-foreground", fieldErrors.number && 'text-destructive')}>
              <strong className="text-foreground">Número</strong> *
            </label>
            <Input
              id="number"
              value={customerData.number}
              onChange={(e) => onInputChange('number', e.target.value)}
              placeholder="123"
              className={cn("h-11 border-border/60 bg-[#FAFAFA] placeholder:text-muted-foreground/40", fieldErrors.number && 'border-destructive focus-visible:ring-destructive')}
            />
            {fieldErrors.number && (
              <p className="text-xs text-destructive">Informe o número</p>
            )}
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="complement" className="text-xs text-muted-foreground">
              <strong className="text-foreground">Complemento</strong>
            </label>
            <Input
              id="complement"
              value={customerData.complement}
              onChange={(e) => onInputChange('complement', e.target.value)}
              placeholder="Apto, Bloco..."
              className="h-11 border-border/60 bg-[#FAFAFA] placeholder:text-muted-foreground/40"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="neighborhood" className={cn("text-xs text-muted-foreground", fieldErrors.neighborhood && 'text-destructive')}>
              <strong className="text-foreground">Bairro</strong> *
            </label>
            <Input
              id="neighborhood"
              value={customerData.neighborhood}
              onChange={(e) => onInputChange('neighborhood', e.target.value)}
              placeholder="Seu bairro"
              className={cn("h-11 border-border/60 bg-[#FAFAFA] placeholder:text-muted-foreground/40", fieldErrors.neighborhood && 'border-destructive focus-visible:ring-destructive')}
            />
            {fieldErrors.neighborhood && (
              <p className="text-xs text-destructive">Informe o bairro</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="city" className={cn("text-xs text-muted-foreground", fieldErrors.city && 'text-destructive')}>
              <strong className="text-foreground">Cidade</strong> *
            </label>
            <Input
              id="city"
              value={customerData.city}
              onChange={(e) => onInputChange('city', e.target.value)}
              placeholder="Sua cidade"
              className={cn("h-11 border-border/60 bg-[#FAFAFA] placeholder:text-muted-foreground/40", fieldErrors.city && 'border-destructive focus-visible:ring-destructive')}
            />
            {fieldErrors.city && (
              <p className="text-xs text-destructive">Informe a cidade</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="state" className={cn("text-xs text-muted-foreground", fieldErrors.state && 'text-destructive')}>
              <strong className="text-foreground">Estado</strong> *
            </label>
            <Input
              id="state"
              value={customerData.state}
              onChange={(e) => onInputChange('state', e.target.value)}
              placeholder="UF"
              maxLength={2}
              className={cn("h-11 border-border/60 bg-[#FAFAFA] placeholder:text-muted-foreground/40", fieldErrors.state && 'border-destructive focus-visible:ring-destructive')}
            />
            {fieldErrors.state && (
              <p className="text-xs text-destructive">Informe o estado</p>
            )}
          </div>
        </div>
      </div>

      {/* Shipping Options */}
      {showOptions && (
        <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm animate-fade-in">
          <h3 className="text-sm font-semibold mb-3 text-foreground">Opções de Entrega via Correios</h3>
          <div className="space-y-3">
            {/* Correios Grátis */}
            <button
              type="button"
              onClick={() => onShippingChange?.('free')}
              className={cn(
                "w-full text-left rounded-lg border-2 p-4 transition-all",
                selectedShipping === 'free'
                  ? "border-accent bg-accent/5"
                  : "border-border hover:border-accent/50"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors",
                  selectedShipping === 'free' ? "border-accent" : "border-border"
                )}>
                  {selectedShipping === 'free' && (
                    <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                  )}
                </div>
                <img src={shippingBoxIcon} alt="Correios Grátis" className="w-10 h-10 flex-shrink-0 object-contain" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Correios Grátis — Envio Econômico
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {customerData.city}, {customerData.state} • 11 a 14 dias úteis ({deliveryEstimate.dateStart} – {deliveryEstimate.dateEnd})
                      </p>
                    </div>
                    <span className="text-sm font-bold flex-shrink-0 text-emerald-600">
                      Grátis
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-border/50 text-[10px] text-muted-foreground">
                <img src={correiosLogo} alt="Correios" className="w-5 h-5 object-contain" />
                <span>Correios • Despacho em até 24h úteis de São Paulo – SP • Rastreamento incluído</span>
              </div>
            </button>

            {/* Correios SEDEX */}
            <button
              type="button"
              onClick={() => onShippingChange?.('sedex')}
              className={cn(
                "w-full text-left rounded-lg border-2 p-4 transition-all",
                selectedShipping === 'sedex'
                  ? "border-accent bg-accent/5"
                  : "border-border hover:border-accent/50"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors",
                  selectedShipping === 'sedex' ? "border-accent" : "border-border"
                )}>
                  {selectedShipping === 'sedex' && (
                    <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                  )}
                </div>
                <img src={shippingBoxIcon} alt="Correios SEDEX" className="w-10 h-10 flex-shrink-0 object-contain" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-foreground">Correios SEDEX</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {customerData.city}, {customerData.state} • 9 a 12 dias úteis
                      </p>
                    </div>
                    <span className="text-sm font-bold flex-shrink-0 text-foreground">
                      {formatPrice(SHIPPING_COSTS.sedex.toString())}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-border/50 text-[10px] text-muted-foreground">
                <img src={correiosLogo} alt="Correios" className="w-5 h-5 object-contain" />
                <span>Correios SEDEX • Rastreamento prioritário</span>
              </div>
            </button>

            {/* Correios Expresso */}
            <button
              type="button"
              onClick={() => onShippingChange?.('express')}
              className={cn(
                "w-full text-left rounded-lg border-2 p-4 transition-all",
                selectedShipping === 'express'
                  ? "border-accent bg-accent/5"
                  : "border-border hover:border-accent/50"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors",
                  selectedShipping === 'express' ? "border-accent" : "border-border"
                )}>
                  {selectedShipping === 'express' && (
                    <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                  )}
                </div>
                <img src={shippingBoxIcon} alt="Correios Expresso" className="w-10 h-10 flex-shrink-0 object-contain" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-foreground">Correios Expresso</p>
                        <span className="text-[10px] font-bold bg-zinc-900 text-white px-2 py-0.5 rounded-full uppercase tracking-wide">Prioritário</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {customerData.city}, {customerData.state} • 6 a 8 dias úteis
                      </p>
                    </div>
                    <span className="text-sm font-bold flex-shrink-0 text-foreground">
                      {formatPrice(SHIPPING_COSTS.express.toString())}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-border/50 text-[10px] text-muted-foreground">
                <img src={correiosLogo} alt="Correios" className="w-5 h-5 object-contain" />
                <span>Correios Expresso • Rastreamento completo</span>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
