import { Container } from '../ui/Container';
import { CheckCircle2 } from 'lucide-react';

export function WhoWeSupport() {
  return (
    <section className="py-24 bg-warm-100">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <div className="relative order-2 lg:order-1 animate-fade-in">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1602030028438-4cf153cbae9e?q=80&w=1470&auto=format&fit=crop" 
                alt="Family walking together" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-brand-900 text-white p-6 rounded-2xl shadow-xl max-w-xs">
              <p className="font-serif text-lg font-bold mb-1">"Partners in Parenting"</p>
              <p className="text-brand-200 text-sm">Building strong families together.</p>
            </div>
          </div>

          {/* Text Side */}
          <div className="order-1 lg:order-2 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl md:text-4xl font-serif text-brand-900 mb-6">
              Who We Support
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              We are here for families with children aged 0 to 8 across the Anglophone East region. Whether you are expecting your first child or navigating the early school years, our team is ready to walk alongside you.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Expectant parents and new families',
                'Children requiring developmental support',
                'Families seeking connection and community',
                'Caregivers looking for evidence-based parenting strategies'
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-brand-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
