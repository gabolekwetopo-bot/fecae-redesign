import { useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../../lib/firebase';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { CheckCircle } from 'lucide-react';

export function AdminSettings() {
  const [user] = useAuthState(auth);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage('');
    
    // Simulate saving settings
    setTimeout(() => {
      setMessage('Settings saved successfully!');
      setIsSaving(false);
    }, 800);
  };

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-gray-800">Website Settings</h1>
        <p className="text-gray-500 mt-2">Manage global website configuration and administrator details.</p>
      </div>

      {message && (
        <div className="p-4 mb-6 rounded-lg border bg-green-50 text-green-700 border-green-200 flex items-center">
          <CheckCircle className="w-5 h-5 mr-2" />
          {message}
        </div>
      )}

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">Administrator Account</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Logged in as</label>
          <input 
            type="text" 
            value={user?.email || 'Loading...'} 
            disabled 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
          />
        </div>
        <p className="text-sm text-gray-500">
            To change your password or add new administrators, please visit the Firebase Console.
        </p>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">General Site Settings (Demo)</h2>
        
        <form onSubmit={handleSave}>
          <Input label="Site Title" defaultValue="FECAE - Partners in Parenting" />
          <Input label="Contact Email" defaultValue="reception@fecae.ca" />
          <Input label="Contact Phone" defaultValue="(506) 853-3061" />
          
          <div className="flex justify-end pt-4 border-t mt-6">
            <Button type="submit" variant="primary" disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Settings'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
