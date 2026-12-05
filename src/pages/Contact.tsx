import { useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { Container } from '../components/ui/Container';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Button } from '../components/ui/Button';
import { CheckCircle } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic Validation
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Simulate submission
    setErrors({});
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div>
      <PageHeader 
        title="Contact Us" 
        description="Get in touch with our team. We are here to answer your questions and connect you with the right resources."
      />
      <Container className="py-16">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          {/* Form */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-serif text-brand-900 mb-2">Message Sent!</h3>
                <p className="text-gray-600 mb-6">Thank you for reaching out. This is a demonstration, so no actual email was sent.</p>
                <Button variant="outline" onClick={() => setIsSubmitted(false)}>Send Another Message</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="text-2xl font-serif text-brand-900 mb-6">Send us a message</h3>
                <Input 
                  label="Full Name" 
                  placeholder="Jane Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  error={errors.name}
                />
                <Input 
                  label="Email Address" 
                  type="email"
                  placeholder="jane@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  error={errors.email}
                />
                <Textarea 
                  label="Message" 
                  placeholder="How can we help you?"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  error={errors.message}
                />
                <Button type="submit" variant="primary" className="w-full mt-2">Send Message</Button>
              </form>
            )}
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-serif font-bold text-brand-900 mb-4">Contact Information</h3>
              <p className="text-gray-600 mb-2"><strong>Phone:</strong> (506) 853-3061</p>
              <p className="text-gray-600 mb-2"><strong>Email:</strong> reception@fecae.ca</p>
              <p className="text-gray-600"><strong>Hours:</strong> Mon-Fri, 8:00 AM - 4:00 PM</p>
            </div>
            <div className="bg-warm-100 p-6 rounded-2xl border border-warm-200">
              <h4 className="font-semibold text-brand-900 mb-2">Need immediate support?</h4>
              <p className="text-sm text-gray-700">If you are in crisis or need urgent assistance, please contact emergency services or a local crisis line.</p>
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}
