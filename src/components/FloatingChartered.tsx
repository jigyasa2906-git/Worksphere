import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User } from 'lucide-react';

export default function FloatingChartered({ onOpen }: { onOpen: () => void }) {
  const { profile } = useAuth();
  const [open, setOpen] = useState(false);

  if (profile?.role !== 'company_admin') return null;

  const sample = {
    ca_name: 'Ravi Kumar',
    firm_name: 'Kumar & Associates',
    ca_email: 'ravi.kumar@kumarassociates.com',
    ca_phone: '+91 98765 43210',
    registration_number: 'CA-REG-2024-9988',
    bank_account: 'BANK - 1234567890',
  };

  return (
    <div className="fixed right-4 bottom-8 z-50">
      <div className={`flex flex-col items-end ${open ? 'space-y-3' : ''}`}>
        {open && (
          <div className="w-80 bg-white rounded-xl shadow-lg border border-slate-200 p-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-900">Chartered Account</div>
                <div className="text-xs text-slate-500">Primary CA contact for {profile?.company || 'your company'}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setOpen(false)} className="text-slate-500 hover:text-slate-700">✕</button>
              </div>
            </div>

            <div className="mt-3 text-sm text-slate-700 space-y-2">
              <div><span className="font-medium">Name:</span> {sample.ca_name}</div>
              <div><span className="font-medium">Firm:</span> {sample.firm_name}</div>
              <div><span className="font-medium">Email:</span> {sample.ca_email}</div>
              <div><span className="font-medium">Phone:</span> {sample.ca_phone}</div>
              <div><span className="font-medium">Reg. No:</span> {sample.registration_number}</div>
              <div><span className="font-medium">Bank:</span> {sample.bank_account}</div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button onClick={() => { onOpen(); setOpen(false); }} className="px-3 py-1.5 bg-emerald-600 text-white rounded-md text-sm">Open</button>
              <button onClick={() => setOpen(false)} className="text-sm text-slate-500 hover:text-slate-700">Close</button>
            </div>
          </div>
        )}

        <button
          onClick={() => setOpen((v) => !v)}
          className="w-12 h-12 flex items-center justify-center bg-emerald-600 text-white rounded-full shadow-md hover:bg-emerald-700"
          aria-expanded={open}
          title="Chartered Account"
        >
          <User className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
