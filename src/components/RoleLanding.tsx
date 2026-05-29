import React from 'react';
import './RoleLanding.css';

export function RoleLanding() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="max-w-4xl mx-auto p-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to Bolt</h1>
          <p className="text-slate-600 mb-8">A unified platform for students, employees and companies to connect, share and grow.</p>

          <div className="flex gap-4 justify-center">
            <a href="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Home</a>
            <a href="/login" className="px-6 py-3 border border-slate-200 rounded-lg hover:bg-slate-100">Sign in</a>
            <a href="/signup" className="px-6 py-3 border border-slate-200 rounded-lg hover:bg-slate-100">Get started</a>
          </div>
        </div>
      </div>
    </div>
  );
}

