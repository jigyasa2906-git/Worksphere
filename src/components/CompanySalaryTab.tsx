import React from 'react';
import { Wallet, ArrowUpRight, ArrowDownRight, Users } from 'lucide-react';

/**
 * Company Salary tab (view-only):
 * Describes:
 * 1) Company investment & expenditure
 * 2) Money the company provides to the employee
 *
 * Intentionally no Supabase writes/reads to avoid schema assumptions.
 */
export function CompanySalaryTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2 flex items-center gap-2">
            <Wallet size={20} className="text-emerald-600" />
            Salary & Company Spending
          </h3>
          <p className="text-sm text-slate-600">
            This section helps employees understand how the company invests and spends its resources—and
            how that translates into compensation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-3">
            <ArrowUpRight size={18} className="text-emerald-600" />
            <h4 className="font-semibold text-slate-900">Investment (Where value is built)</h4>
          </div>
          <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
            <li>Technology, tools, and infrastructure</li>
            <li>Training, upskilling, and employee enablement</li>
            <li>Product development and market growth</li>
            <li>Operational improvements and compliance costs</li>
          </ul>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-3">
            <ArrowDownRight size={18} className="text-emerald-600" />
            <h4 className="font-semibold text-slate-900">Expenditure (How resources are used)</h4>
          </div>
          <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
            <li>Monthly operating expenses</li>
            <li>Vendor and service costs</li>
            <li>Regulatory and administrative expenses</li>
            <li>Facilities, travel, and day-to-day costs</li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl border border-slate-200 p-5">
        <div className="flex items-center gap-2 mb-2">
          <Users size={18} className="text-slate-500" />
          <h4 className="font-semibold text-slate-900">Compensation (Money provided to employees)</h4>
        </div>
        <p className="text-sm text-slate-600 mb-4">
          Compensation generally includes salary and related benefits. Your company can map these categories to
          the totals it chooses to share.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-white rounded-lg border border-slate-200 p-4">
            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Base Salary</div>
            <div className="text-sm font-medium text-slate-800 mt-1">Not configured</div>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 p-4">
            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Bonuses / Incentives</div>
            <div className="text-sm font-medium text-slate-800 mt-1">Not configured</div>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 p-4">
            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Benefits</div>
            <div className="text-sm font-medium text-slate-800 mt-1">Not configured</div>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 p-4">
            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Deductions</div>
            <div className="text-sm font-medium text-slate-800 mt-1">Not configured</div>
          </div>
        </div>

        <div className="mt-4 text-xs text-slate-500">
          Note: This tab is view-only and does not read/write database fields.
        </div>
      </div>
    </div>
  );
}

