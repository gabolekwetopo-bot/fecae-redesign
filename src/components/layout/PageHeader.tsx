import { Container } from '../ui/Container';

interface PageHeaderProps {
  title: string;
  description: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="bg-brand-900 text-white py-16 md:py-24">
      <Container>
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{title}</h1>
          <p className="text-lg text-brand-100 leading-relaxed">{description}</p>
        </div>
      </Container>
    </div>
  );
}
