import { useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { UserPlus, Stethoscope } from 'lucide-react';
import { ReferralForm } from '../components/sections/ReferralForm';

export function Referrals() {
  const [activeForm, setActiveForm] = useState<'none' | 'self' | 'professional'>('none');

  return (
    <div>
      <PageHeader 
        title="Referrals" 
        description="Whether you are a family seeking support or a professional making a referral, we are here to help."
      />
      <Container className="py-16">
        
        {activeForm === 'none' && (
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Self Referral Card */}
            <div className="bg-warm-50 p-8 rounded-2xl border border-warm-200">
              <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm mb-6">
                <UserPlus className="w-6 h-6 text-brand-600" />
              </div>
              <h3 className="text-2xl font-serif text-brand-900 mb-4">For Families (Self-Referral)</h3>
              <p className="text-gray-600 mb-6">If you are a parent or caregiver looking for support, you can refer yourself and your child to our services.</p>
              <Button variant="primary" className="w-full" onClick={() => setActiveForm('self')}>Start Self-Referral</Button>
            </div>

            {/* Professional Referral Card */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="bg-brand-50 w-12 h-12 rounded-xl flex items-center justify-center shadow-sm mb-6">
                <Stethoscope className="w-6 h-6 text-brand-600" />
              </div>
              <h3 className="text-2xl font-serif text-brand-900 mb-4">For Professionals</h3>
              <p className="text-gray-600 mb-6">If you are a healthcare provider, educator, or social worker, you can make a professional referral with family consent.</p>
              <Button variant="outline" className="w-full" onClick={() => setActiveForm('professional')}>Professional Referral Form</Button>
            </div>
          </div>
        )}

        {activeForm !== 'none' && (
          <div>
            <div className="max-w-2xl mx-auto mb-6">
              <button 
                onClick={() => setActiveForm('none')}
                className="text-brand-600 hover:text-brand-800 font-medium flex items-center"
              >
                &larr; Back to referral options
              </button>
            </div>
            <ReferralForm type={activeForm} />
          </div>
        )}

      </Container>
    </div>
  );
}
