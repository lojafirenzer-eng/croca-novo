import { AppTopBar } from '@/components/store/AppTopBar';
import { Header } from '@/components/store/Header';
import { HeroBanner } from '@/components/store/HeroBanner';
import { CrocaSections } from '@/components/store/CrocaSections';
import { AppBanner } from '@/components/store/AppBanner';
import { Footer } from '@/components/store/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <AppTopBar />
      <Header />
      <main>
        <HeroBanner />
        <CrocaSections />
      </main>
      <AppBanner />
      <Footer />
    </div>
  );
}
