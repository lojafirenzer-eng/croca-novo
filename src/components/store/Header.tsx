import { useState } from 'react';
import { Link, useNavigate } from '@/lib/router';
import { Menu, X, Search, ShoppingCart, User, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { CartDrawer } from './CartDrawer';
import { Logo } from './Logo';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const flavorLinks = [
  { name: 'Ao Leite (250 g)', href: '/produto/croca-ao-leite' },
  { name: 'Branco (250 g)', href: '/produto/croca-branco' },
  { name: 'Rubi (250 g)', href: '/produto/croca-rubi' },
  { name: 'Limão Siciliano (250 g)', href: '/produto/croca-limao-siciliano' },
  { name: '70% Cacau (250 g)', href: '/produto/croca-70-cacau' },
  { name: 'Preto Zero Açúcar & Vegano', href: '/produto/croca-preto-zero' },
  { name: 'Branco Zero Açúcar & Vegano', href: '/produto/croca-branco-zero' },
];

const kitLinks = [
  { name: 'Todos os Kits (até 20% OFF)', href: '/produtos?type=kits' },
  { name: 'Dupla Clássica (5% OFF)', href: '/produto/kit-dupla-classica' },
  { name: 'Dupla Frutada (5% OFF)', href: '/produto/kit-dupla-frutada' },
  { name: 'Trio Favoritos (10% OFF)', href: '/produto/kit-trio-favoritos' },
  { name: 'Trio Intenso & Zero (10% OFF)', href: '/produto/kit-trio-intenso-zero' },
  { name: 'Kit Presente (10% OFF)', href: '/produto/kit-presente' },
  { name: 'Degustação 7 Sabores (20% OFF)', href: '/produto/kit-degustacao-7-sabores' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [orderLoginOpen, setOrderLoginOpen] = useState(false);
  const [cpfInput, setCpfInput] = useState('');
  const [orderCodeInput, setOrderCodeInput] = useState('');

  const { setOpen: setCartOpen } = useCartStore();
  const totalItems = useCartStore((state) => state.getTotalItems());
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/produtos?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const formatCpf = (value: string) => {
    const numbers = value.replace(/\D/g, '').slice(0, 11);
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}.${numbers.slice(3)}`;
    if (numbers.length <= 9) return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`;
    return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9)}`;
  };

  const handleOrderLogin = () => {
    const cleanCpf = cpfInput.replace(/\D/g, '');
    if (cleanCpf.length !== 11) {
      toast.error('CPF inválido');
      return;
    }
    if (!orderCodeInput.trim()) {
      toast.error('Insira o código do pedido');
      return;
    }
    setOrderLoginOpen(false);
    navigate(`/rastreio?cpf=${encodeURIComponent(cleanCpf)}&pedido=${encodeURIComponent(orderCodeInput.trim())}`);
    setCpfInput('');
    setOrderCodeInput('');
  };

  return (
    <>
      <header className="bg-background text-foreground border-b border-border sticky top-0 z-40">
        <nav className="bg-background px-4 md:px-10 py-3 md:py-4">
          <div className="flex items-center justify-between max-w-7xl mx-auto w-full relative">
            {/* Mobile Left Actions */}
            <div className="lg:hidden flex items-center gap-1">
              <button
                className="p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <button
                className="p-2 hover:bg-muted rounded-full transition-colors"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Pesquisar"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Desktop Navigation - Left */}
            <div className="hidden lg:flex items-center gap-7 flex-1">
              <Link to="/" className="text-xs font-medium uppercase tracking-widest hover:opacity-60 transition-opacity">
                Início
              </Link>

              <div className="relative group">
                <Link
                  to="/produtos?type=sabores"
                  className="flex items-center gap-1 text-xs font-medium uppercase tracking-widest hover:opacity-60 transition-opacity"
                >
                  7 Sabores
                  <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                </Link>
                <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-background border border-border py-2 min-w-[230px] shadow-md rounded-md">
                    {flavorLinks.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="block px-4 py-2 text-xs tracking-wide hover:bg-muted transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative group">
                <Link
                  to="/produtos?type=kits"
                  className="flex items-center gap-1 text-xs font-medium uppercase tracking-widest hover:opacity-60 transition-opacity"
                >
                  Kits
                  <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                </Link>
                <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-background border border-border py-2 min-w-[240px] shadow-md rounded-md">
                    {kitLinks.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="block px-4 py-2 text-xs tracking-wide hover:bg-muted transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link to="/sobre" className="text-xs font-medium uppercase tracking-widest hover:opacity-60 transition-opacity">
                Sobre Nós
              </Link>

              <Link to="/faq" className="text-xs font-medium uppercase tracking-widest hover:opacity-60 transition-opacity">
                FAQ
              </Link>
            </div>

            {/* Official Crocá Logo - Center */}
            <Link to="/" className="navbar-brand absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 lg:mx-auto">
              <Logo className="h-8 md:h-9 w-auto" />
            </Link>

            {/* Right Actions */}
            <div className="flex items-center gap-3 flex-1 justify-end">
              <button
                className="hidden lg:block p-2 hover:bg-muted rounded-full transition-colors"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Pesquisar"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setOrderLoginOpen(true)}
                className="p-2 hover:bg-muted rounded-full transition-colors"
                aria-label="Acompanhar pedido"
              >
                <User className="w-5 h-5" />
              </button>
              <button
                className="p-2 hover:bg-muted rounded-full transition-colors relative"
                onClick={() => setCartOpen(true)}
                aria-label="Sacola"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-foreground text-background text-[11px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          {searchOpen && (
            <form onSubmit={handleSearch} className="mt-4 max-w-md mx-auto">
              <input
                type="search"
                placeholder="Buscar sabor ou kit (ex: Rubi, 70% Cacau, Zero, Trio)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 bg-muted border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-foreground"
                autoFocus
              />
            </form>
          )}
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-background border-t border-border">
            <div className="px-5 py-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <Link to="/" className="block text-sm font-bold uppercase tracking-wider" onClick={() => setMobileMenuOpen(false)}>
                Início
              </Link>
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">7 Sabores (250 g)</p>
                {flavorLinks.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="block pl-3 text-sm py-0.5"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Kits com Desconto</p>
                {kitLinks.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="block pl-3 text-sm py-0.5"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-3 pt-2 border-t border-border">
                <Link to="/sobre" className="text-sm font-semibold" onClick={() => setMobileMenuOpen(false)}>
                  Sobre Nós
                </Link>
                <Link to="/faq" className="text-sm font-semibold" onClick={() => setMobileMenuOpen(false)}>
                  Dúvidas Frequentes
                </Link>
                <button
                  className="flex items-center gap-2 text-sm text-left"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setOrderLoginOpen(true);
                  }}
                >
                  <User className="w-4 h-4" />
                  Acompanhar Pedido
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Order Login Dialog */}
      <Dialog open={orderLoginOpen} onOpenChange={setOrderLoginOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">Acompanhar Pedido</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground text-sm">
            Insira seus dados para consultar o rastreamento do seu pedido Crocá.
          </p>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">CPF</label>
              <Input
                type="text"
                placeholder="000.000.000-00"
                value={cpfInput}
                onChange={(e) => setCpfInput(formatCpf(e.target.value))}
                onKeyDown={(e) => e.key === 'Enter' && handleOrderLogin()}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Código do Pedido</label>
              <Input
                type="text"
                placeholder="Ex: #CR1001"
                value={orderCodeInput}
                onChange={(e) => setOrderCodeInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleOrderLogin()}
              />
            </div>
            <Button
              onClick={handleOrderLogin}
              className="w-full bg-primary text-primary-foreground hover:opacity-90 h-11 tracking-widest uppercase text-xs"
            >
              Consultar
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <CartDrawer />
    </>
  );
}
