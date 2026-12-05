import { PageHeader } from '../components/layout/PageHeader';
import { Container } from '../components/ui/Container';

export function Locations() {
  return (
    <div>
      <PageHeader 
        title="Our Locations" 
        description="We serve families across the Anglophone East region. Find the location nearest to you."
      />
      <Container className="py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {['Moncton', 'Salisbury', 'Hillsborough', 'Sackville'].map((town) => (
            <div key={town} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-serif text-brand-900 mb-4">{town}</h3>
              <p className="text-gray-600">Contact information and specific location details for {town} will be listed here.</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
