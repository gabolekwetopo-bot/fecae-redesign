import React, { useState } from 'react';
import { Info, X } from 'lucide-react';

export function DemoBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-brand-900 text-white px-4 py-2 text-sm text-center relative flex items-center justify-center">
      <Info className="w-4 h-4 mr-2" />
      <span>
        <strong>Demonstration Website:</strong> This is a private concept demo. Not an official FECAE website.
      </span>
      <button 
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white focus:outline-none focus:ring-1 focus:ring-white rounded"
        aria-label="Dismiss banner"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
