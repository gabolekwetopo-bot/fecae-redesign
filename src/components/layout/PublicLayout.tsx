import { Outlet } from 'react-router-dom';
import { DemoBanner } from './DemoBanner';
// We will build these Header and Footer components in the next step
import { Header } from './Header'; 
import { Footer } from './Footer';

export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-warm-50">
      <DemoBanner />
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
