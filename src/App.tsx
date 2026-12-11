import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster as Sonner } from "@/components/ui/sonner";
import ScrollToTop from "@/components/ScrollToTop";
import { PageTransition } from "@/components/PageTransition";
import { ExitIntentPopup } from "@/components/store/ExitIntentPopup";
import { useCartSync } from "@/hooks/useCartSync";

import Index from "@/pages/Index";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import Collection from "@/pages/Collection";
import Checkout from "@/pages/Checkout";
import ThankYou from "@/pages/ThankYou";
import About from "@/pages/About";
import FAQ from "@/pages/FAQ";
import ExchangesReturns from "@/pages/ExchangesReturns";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfUse from "@/pages/TermsOfUse";
import Tracking from "@/pages/Tracking";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/NotFound";

function StoreChrome() {
  useCartSync();
  return (
    <>
      <ScrollToTop />
      <PageTransition />
      <ExitIntentPopup />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <TooltipProvider>
        <StoreChrome />
        <Sonner position="top-center" />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/produtos" element={<Products />} />
          <Route path="/produto/:handle" element={<ProductDetail />} />
          <Route path="/colecao" element={<Collection />} />
          <Route path="/colecao/:slug" element={<Collection />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/obrigado" element={<ThankYou />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/trocas" element={<ExchangesReturns />} />
          <Route path="/privacidade" element={<PrivacyPolicy />} />
          <Route path="/termos" element={<TermsOfUse />} />
          <Route path="/rastreio" element={<Tracking />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </BrowserRouter>
  );
}
