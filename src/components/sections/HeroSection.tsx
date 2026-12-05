import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative bg-warm-50 py-20 lg:py-32 overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl animate-fade-in">
            <span className="inline-block py-1 px-3 rounded-full bg-brand-100 text-brand-700 text-sm font-semibold tracking-wide mb-6 uppercase">
              Serving Families in New Brunswick
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-brand-900 leading-tight mb-6">
              A strong start for every child, a helping hand for every family.
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
              FECAE provides early intervention and support services for families and children aged 0-8. We are your partners in parenting, offering guidance and community resources.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/referrals">
                <Button variant="primary" size="lg" className="w-full sm:w-auto flex items-center justify-center gap-2">
                  How to Get Support <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/programs">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Explore Programs
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative lg:ml-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-8 border-white relative z-10">
               <img 
                 src="https://images.unsplash.com/photo-1544126592-807ade215a0b?q=80&w=1470&auto=format&fit=crop" 
                 alt="Mother playing with child" 
                 className="w-full h-full object-cover"
               />
            </div>
            {/* Decorative background shape */}
            <div className="absolute top-10 -right-10 w-full h-full bg-brand-200 rounded-2xl -z-10" />
            
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 z-20 hidden sm:block">
              <p className="text-sm font-bold text-brand-900">Non-Profit Organisation</p>
              <p className="text-xs text-gray-500">Serving Anglophone East</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
