import { PageHeader } from '../components/layout/PageHeader';
import { Container } from '../components/ui/Container';

export function About() {
  return (
    <div>
      <PageHeader 
        title="About FECAE" 
        description="Learn more about our mission, our history, and the team dedicated to supporting families in Anglophone East."
      />
      <Container className="py-16">
        <div className="prose max-w-none text-gray-600">
          <h2 className="text-3xl font-serif text-brand-900 mb-6">Our Mission</h2>
          <p className="mb-4">
            Family & Early Childhood Anglophone East Inc. (FECAE) is a non-profit early intervention agency dedicated to supporting families and children aged 0-8. We believe that every child deserves a strong start, and every family deserves a helping hand.
          </p>
          <p>
            Our services are free, voluntary, and confidential. We work in partnership with parents and caregivers to provide the resources, education, and support needed to foster healthy development and strong family bonds.
          </p>
        </div>
      </Container>
    </div>
  );
}
