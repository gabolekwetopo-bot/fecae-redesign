import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Container } from '../ui/Container';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { CheckCircle } from 'lucide-react';

interface ReferralFormProps {
  type: 'self' | 'professional';
}

export function ReferralForm({ type }: ReferralFormProps) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      await addDoc(collection(db, 'referrals'), {
        ...formData,
        type,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setIsSuccess(true);
    } catch (err: any) {
      console.error("Error submitting referral:", err);
      setError('There was an error submitting your referral. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-serif text-brand-900 mb-2">Referral Submitted</h3>
        <p className="text-gray-600 mb-6">
          Thank you for reaching out. A member of our team will contact you shortly. 
          <br /><br />
          <em>(Demonstration Note: This is a secure demo. No real referral was sent.)</em>
        </p>
        <Button variant="outline" onClick={() => setIsSuccess(false)}>Submit Another</Button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 max-w-2xl mx-auto">
      <h3 className="text-2xl font-serif text-brand-900 mb-6">
        {type === 'self' ? 'Family Self-Referral' : 'Professional Referral'}
      </h3>
      
      {error && <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-200">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-2 gap-4">
          <Input 
            label={type === 'self' ? "Your Name" : "Your Name / Agency"}
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
            placeholder="Jane Doe"
          />
          <Input 
            label="Email Address" 
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
            placeholder="jane@example.com"
          />
        </div>
        
        <Input 
          label="Phone Number" 
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({...formData, phone: e.target.value})}
          required
          placeholder="(506) 555-0123"
        />

        <Textarea 
          label={type === 'self' ? "How can we help you?" : "Reason for Referral"}
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          required
          placeholder={type === 'self' ? "Please tell us briefly what kind of support you are looking for..." : "Please provide a brief overview of the family's needs (with consent)."}
          rows={4}
        />

        <div className="bg-blue-50 text-blue-800 p-4 rounded-lg text-sm mb-6 flex items-start">
          <p><strong>Privacy Note:</strong> Do not include sensitive child information in this form. A team member will follow up securely.</p>
        </div>

        <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Referral'}
        </Button>
      </form>
    </div>
  );
}
