import { PageHeader } from '../components/layout/PageHeader';
import { Container } from '../components/ui/Container';
import { ServicesGrid } from '../components/sections/ServicesGrid';

export function Programs() {
  return (
    <div>
      <PageHeader 
        title="Programs & Services" 
        description="Explore the range of free, confidential support services we offer to families and children."
      />
      <ServicesGrid />
    </div>
  );
}
