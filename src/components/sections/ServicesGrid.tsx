import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { ArrowRight, Home, Users, ClipboardCheck, Heart } from 'lucide-react';

export function ServicesGrid() {
  const services = [
    {
      title: 'Home Visiting',
      description: 'Personalized support and guidance in the comfort of your own home. Our team helps with routines, milestones, and community connections.',
      icon: <Home className="w-6 h-6 text-brand-600" />,
      link: '/programs'
    },
    {
      title: 'Parenting Programs',
      description: 'Groups and sessions to connect with other parents, build skills, and share experiences in a supportive environment.',
      icon: <Users className="w-6 h-6 text-brand-600" />,
      link: '/programs'
    },
    {
      title: 'Developmental Screening',
      description: 'Early identification and referrals to ensure your child thrives. We help navigate the system and access the right resources.',
      icon: <ClipboardCheck className="w-6 h-6 text-brand-600" />,
      link: '/programs'
    },
    {
      title: 'Infant-Parent Attachment',
      description: 'Specialized support to build strong, healthy bonds from the start, promoting emotional well-being and secure relationships.',
      icon: <Heart className="w-6 h-6 text-brand-600" />,
      link: '/programs'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-900 mb-4">Our Core Services</h2>
          <p className="text-lg text-gray-600">
            We provide a range of free, confidential programs designed to support families and early childhood development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-warm-50 rounded-2xl p-8 border border-warm-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed flex-grow mb-6">
                {service.description}
              </p>
              <Link to={service.link} className="inline-flex items-center text-brand-600 font-medium text-sm hover:text-brand-800 transition-colors">
                Learn more <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
