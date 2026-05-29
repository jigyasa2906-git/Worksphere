import React, { useEffect, useMemo, useState } from 'react';
import { supabase, Company } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Building2, MapPin, Mail, Phone, Globe, Edit2, Save, X, Link as LinkIcon } from 'lucide-react';
import { CompanySalaryTab } from './CompanySalaryTab';

type CompanyProfileData = Partial<Company>;

export function CompanyProfile() {
  const { profile, user } = useAuth();

  const [company, setCompany] = useState<CompanyProfileData | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editData, setEditData] = useState<CompanyProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'details' | 'chartered' | 'salary'>('details');

  const completionPercent = useMemo(() => {
    if (!editData) return 0;
    const fields: Array<keyof CompanyProfileData> = [
      'name',
      'industry',
      'description',
      'website',
    ];

    let filled = 0;
    let total = 0;

    fields.forEach((f) => {
      total += 1;
      const v = editData[f];
      if (typeof v === 'string' && v.trim().length > 0) filled += 1;
    });

    return Math.round((filled / total) * 100);
  }, [editData]);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        setLoading(true);

        // Best-effort mapping: if the authenticated company_admin has an associated company,
        // the schema typically stores it in employees/hr/company-specific tables. We only have
        // the `companies` table typed here, so we attempt to find by user/company mapping.
        // If your backend schema differs, this query is the only place to adjust.
        if (!user) return;

        // Try: company_admin users may have profile.name/company_id not shown in this repo.
        // Fallback: use the first company for now (non-destructive UI; no write).
        const { data: companyData } = await supabase
          .from('companies')
          .select('*')
          .limit(1)
          .maybeSingle();

        if (companyData) {
          setCompany(companyData);
          setEditData(companyData);
        } else {
          setCompany(null);
          setEditData({});
        }
      } catch (e) {
        console.error('Failed to load company profile:', e);
        setCompany(null);
        setEditData({});
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, [user]);

  const handleSave = async () => {
    if (!editData || !company?.id) return;

    try {
      setLoading(true);

      // Only update fields that exist in our Company interface.
      const payload: Partial<Company> = {
        name: (editData.name ?? '').toString(),
        logo: (editData.logo ?? '').toString(),
        industry: (editData.industry ?? '').toString(),
        size: (editData.size ?? 0) as number,
        description: (editData.description ?? '').toString(),
        website: (editData.website ?? '').toString(),
      };

      const { data, error } = await supabase.from('companies').update(payload).eq('id', company.id).select('*').maybeSingle();
      if (error) throw error;
      if (data) {
        setCompany(data);
        setEditData(data);
      }
      setIsEditMode(false);
    } catch (e) {
      console.error('Failed to save company profile:', e);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !company) {
    return (
      <div className="min-h-[200px] bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex items-center justify-center">
        <div className="text-slate-600 text-sm">Loading company profile...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center text-2xl font-bold text-emerald-600">
              {(company?.name?.charAt(0) || profile?.name?.charAt(0) || 'C').toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold">{company?.name || 'Company Profile'}</h1>
              <p className="text-emerald-100">{company?.industry || 'Add industry'}</p>
              <p className="text-emerald-100">{company?.description || 'Add a short description of your company.'}</p>
            </div>
          </div>

          <button
            onClick={() => {
              setIsEditMode((v) => !v);
              if (!isEditMode && company) setEditData(company);
            }}
            className="px-4 py-2 rounded-lg bg-white/95 text-emerald-700 font-medium hover:bg-white transition-colors flex items-center gap-2"
          >
            {isEditMode ? <X size={16} /> : <Edit2 size={16} />}
            {isEditMode ? 'Cancel' : 'Edit'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-slate-700">Profile Completion</h3>
          <span className="text-lg font-bold text-emerald-600">{completionPercent}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('details')}
            className={`px-3 py-2 rounded-md text-sm font-medium ${activeTab === 'details' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Details
          </button>
          <button
            onClick={() => setActiveTab('chartered')}
            className={`px-3 py-2 rounded-md text-sm font-medium ${activeTab === 'chartered' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Chartered Account
          </button>
          <button
            onClick={() => setActiveTab('salary')}
            className={`px-3 py-2 rounded-md text-sm font-medium ${activeTab === 'salary' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Salary
          </button>
        </div>
      </div>


      {!isEditMode ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {activeTab === 'details' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Building2 size={20} className="text-emerald-600" />
                Company Details
              </h3>

              <div className="space-y-3">
                <Field label="Description" value={company?.description || '—'} />
                <Field label="Industry" value={company?.industry || '—'} />
                <Field label="Company Size" value={company?.size ? String(company.size) : '—'} />
              </div>
              </div>
            )}

            {activeTab === 'chartered' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <Building2 size={20} className="text-emerald-600" />
                  Chartered Account
                </h3>
                <CharteredForm companyId={company?.id} />
              </div>
            )}

            {activeTab === 'salary' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <CompanySalaryTab />
              </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Website & Branding</h3>
              <div className="space-y-3">
                <LinkField label="Website" url={company?.website} />
              </div>
            </div>

          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Contact</h3>
              <div className="space-y-3">
                <InlineField label="Email" icon={<Mail size={16} className="text-slate-400" />} value={'—'} />
                <InlineField label="Phone" icon={<Phone size={16} className="text-slate-400" />} value={'—'} />
                <InlineField label="Location" icon={<MapPin size={16} className="text-slate-400" />} value={'—'} />
              </div>
              <p className="text-xs text-slate-500 mt-4">Contact/location fields are placeholders because the current frontend schema only types `companies` with industry/description/website.</p>
            </div>

            <div className="bg-slate-50 rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Globe size={18} className="text-slate-500" />
                Public Preview
              </h3>
              <div className="text-sm text-slate-700">
                <div className="font-medium">{company?.name || 'Your company name'}</div>
                <div className="text-slate-500">{company?.industry || 'Industry'}</div>
                <div className="text-slate-500 mt-2">{company?.website || 'https://your-company.com'}</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Edit Company Profile</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                <input
                  value={editData?.name || ''}
                  onChange={(e) => setEditData((d) => ({ ...(d || {}), name: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Industry</label>
                <input
                  value={editData?.industry || ''}
                  onChange={(e) => setEditData((d) => ({ ...(d || {}), industry: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Company Size</label>
                <input
                  type="number"
                  value={editData?.size ?? 0}
                  onChange={(e) => setEditData((d) => ({ ...(d || {}), size: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  min={0}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Website</label>
                <input
                  value={editData?.website || ''}
                  onChange={(e) => setEditData((d) => ({ ...(d || {}), website: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="https://example.com"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <textarea
                  value={editData?.description || ''}
                  onChange={(e) => setEditData((d) => ({ ...(d || {}), description: e.target.value }))}
                  rows={4}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="What does your company do?"
                />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-3 border-t border-slate-200 pt-5">
              <button
                onClick={() => {
                  setIsEditMode(false);
                  if (company) setEditData(company);
                }}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={loading}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                <Save size={16} />
                Save Changes
              </button>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <LinkIcon size={18} className="text-slate-500" />
              Note
            </h3>
            <p className="text-sm text-slate-600">
              This tab only updates the `companies` table fields available in this project. If your backend stores
              additional company contact/location data in another table, wire those fields inside this component only.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">{label}</p>
      <p className="text-sm text-slate-800 mt-1">{value}</p>
    </div>
  );
}

function InlineField({ label, icon, value }: { label: string; icon: React.ReactNode; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">{label}</p>
      <p className="text-sm text-slate-800 flex items-center gap-2 mt-1">
        {icon}
        <span>{value}</span>
      </p>
    </div>
  );
}

function LinkField({ label, url }: { label: string; url?: string }) {
  if (!url) {
    return (
      <Field label={label} value={'—'} />
    );
  }

  const href = url.startsWith('http') ? url : `https://${url}`;

  return (
    <div>
      <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">{label}</p>
      <a href={href} target="_blank" rel="noreferrer" className="text-sm font-medium text-emerald-700 hover:text-emerald-800 flex items-center gap-2 mt-1">
        <Globe size={16} className="text-emerald-500" />
        {url}
      </a>
    </div>
  );
}

// Floating tab component showing a compact Chartered Account panel
function FloatingCharteredTab({ company, onOpen }:{ company: CompanyProfileData | null; onOpen: () => void }){
  const [open, setOpen] = useState(false);

  if (!company) return null;

  const sample = {
    ca_name: 'Ravi Kumar',
    firm_name: 'Kumar & Associates',
    ca_email: 'ravi.kumar@kumarassociates.com',
    ca_phone: '+91 98765 43210',
    registration_number: 'CA-REG-2024-9988',
    bank_account: 'BANK - 1234567890',
  };

  return (
    <div className="fixed right-4 top-1/3 z-50">
      <div className={`flex flex-col items-end ${open ? 'space-y-3' : ''}`}>
        {open && (
          <div className="w-80 bg-white rounded-xl shadow-lg border border-slate-200 p-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-900">Chartered Account</div>
                <div className="text-xs text-slate-500">Primary CA contact for {company.name || 'your company'}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => { setOpen(false); }} className="text-slate-500 hover:text-slate-700">✕</button>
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
              <button onClick={() => { setOpen(false); }} className="text-sm text-slate-500 hover:text-slate-700">Close</button>
            </div>
          </div>
        )}

        <button
          onClick={() => setOpen((v) => !v)}
          className="px-3 py-2 bg-emerald-600 text-white rounded-full shadow-md hover:bg-emerald-700 text-sm"
          aria-expanded={open}
        >
          Chartered Account
        </button>
      </div>
    </div>
  );
}

function CharteredForm({ companyId }: { companyId?: string | null }) {
  const [form, setForm] = useState({
    ca_name: '',
    firm_name: '',
    ca_email: '',
    ca_phone: '',
    registration_number: '',
    bank_account: '',
  });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!companyId) return;
      try {
        const { data } = await supabase
          .from('company_chartered_accounts')
          .select('*')
          .eq('company_id', companyId)
          .maybeSingle();
        if (data) {
          setForm({
            ca_name: data.ca_name || '',
            firm_name: data.firm_name || '',
            ca_email: data.ca_email || '',
            ca_phone: data.ca_phone || '',
            registration_number: data.registration_number || '',
            bank_account: data.bank_account || '',
          });
        }
      } catch (e) {
        console.error('Failed to load chartered account:', e);
      }
    };

    load();
  }, [companyId]);

  const handleSave = async () => {
    if (!companyId) return;
    setLoading(true);
    try {
      const payload = { company_id: companyId, ...form };
      // Try upsert (works if table exists)
      const { error } = await supabase.from('company_chartered_accounts').upsert(payload, { onConflict: 'company_id' });
      if (error) throw error;
      setSaved(true);
    } catch (e) {
      console.error('Failed to save chartered account:', e);
      setSaved(false);
      // If table doesn't exist, just show sample saved state locally
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">Enter your Chartered Account (CA) contact and firm details. These are saved to `company_chartered_accounts`.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input value={form.ca_name} onChange={(e) => setForm((f) => ({ ...f, ca_name: e.target.value }))} placeholder="CA Name" className="px-3 py-2 border rounded" />
        <input value={form.firm_name} onChange={(e) => setForm((f) => ({ ...f, firm_name: e.target.value }))} placeholder="Firm Name" className="px-3 py-2 border rounded" />
        <input value={form.ca_email} onChange={(e) => setForm((f) => ({ ...f, ca_email: e.target.value }))} placeholder="CA Email" className="px-3 py-2 border rounded" />
        <input value={form.ca_phone} onChange={(e) => setForm((f) => ({ ...f, ca_phone: e.target.value }))} placeholder="CA Phone" className="px-3 py-2 border rounded" />
        <input value={form.registration_number} onChange={(e) => setForm((f) => ({ ...f, registration_number: e.target.value }))} placeholder="Registration Number" className="px-3 py-2 border rounded" />
        <input value={form.bank_account} onChange={(e) => setForm((f) => ({ ...f, bank_account: e.target.value }))} placeholder="Bank Account" className="px-3 py-2 border rounded" />
      </div>
      <div className="flex items-center gap-3">
        <button onClick={handleSave} disabled={loading} className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700">
          {loading ? 'Saving...' : 'Save Chartered Info'}
        </button>
        {saved && <span className="text-sm text-green-600">Saved</span>}
      </div>
    </div>
  );
}

