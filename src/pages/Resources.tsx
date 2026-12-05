import { PageHeader } from '../components/layout/PageHeader';
import { Container } from '../components/ui/Container';
import { FileText, Download } from 'lucide-react';

export function Resources() {
  const resources = [
    {
      title: 'Parenting Tips & Guides',
      description: 'Practical advice for everyday parenting challenges, from sleep routines to positive discipline.',
      type: 'PDF Guide'
    },
    {
      title: 'Early Childhood Development Milestones',
      description: 'A helpful checklist of developmental milestones for children aged 0-8.',
      type: 'PDF Checklist'
    },
    {
      title: 'Community Support Directory',
      description: 'A list of local family support services, food banks, and community resources in Anglophone East.',
      type: 'PDF Directory'
    },
    {
      title: 'Transition to School Guide',
      description: 'Tips and resources to help you and your child prepare for the transition to kindergarten.',
      type: 'PDF Guide'
    }
  ];

  return (
    <div>
      <PageHeader 
        title="Resources" 
        description="Helpful guides, checklists, and information to support your family's journey."
      />
      <Container className="py-16">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {resources.map((resource, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
              <div className="bg-brand-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <FileText className="w-6 h-6 text-brand-600" />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-900 mb-3">{resource.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed flex-grow mb-6">
                {resource.description}
              </p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                <span className="text-xs font-semibold text-brand-500 uppercase tracking-wider">{resource.type}</span>
                <button className="flex items-center text-brand-600 hover:text-brand-800 font-medium text-sm transition-colors">
                  Download <Download className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 italic">Note: Downloadable files are not available in this demonstration.</p>
        </div>
      </Container>
    </div>
  );
}
