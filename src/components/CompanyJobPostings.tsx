import React, { useMemo, useState } from 'react';

type CompanyJob = {
  id: string;
  title: string;
  location: string;
  type: string;
  salary: string;
  status: 'Open' | 'Paused';
  applicants: number;
};

const sampleJobs: CompanyJob[] = [
  {
    id: 'cj-1',
    title: 'Senior Frontend Developer',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120K - $150K',
    status: 'Open',
    applicants: 45,
  },
  {
    id: 'cj-2',
    title: 'Frontend Developer Intern',
    location: 'Remote',
    type: 'Internship',
    salary: '$25/hour',
    status: 'Open',
    applicants: 128,
  },
];

export function CompanyJobPostings() {
  const [jobs, setJobs] = useState<CompanyJob[]>(sampleJobs);
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Open' | 'Paused'>('All');

  const filteredJobs = useMemo(() => {
    if (selectedFilter === 'All') return jobs;
    return jobs.filter((j) => j.status === selectedFilter);
  }, [jobs, selectedFilter]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Job Postings</h2>
            <p className="text-sm text-slate-600">Manage roles, view applicants, and update status.</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-600">Showing</div>
            <div className="text-xl font-bold text-slate-900">{filteredJobs.length}</div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 items-center">
          {(['All', 'Open', 'Paused'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFilter(f)}
              className={`px-3 py-1 text-sm rounded-full transition-colors border border-slate-300 ${
                selectedFilter === f
                  ? 'bg-emerald-600 text-white shadow-sm border-emerald-600'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-4 text-xs text-slate-500">
          This is a UI-only postings panel for now (no DB writes) to avoid schema errors.
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Job</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Type</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Location</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Salary</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Applicants</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.map((job) => (
                <tr key={job.id} className="border-b border-slate-100">
                  <td className="py-3 px-4">
                    <div className="font-medium text-slate-900">{job.title}</div>
                    <div className="text-xs text-slate-500">{job.id}</div>
                  </td>
                  <td className="py-3 px-4 text-slate-700">{job.type}</td>
                  <td className="py-3 px-4 text-slate-700">{job.location}</td>
                  <td className="py-3 px-4 text-slate-700">{job.salary}</td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => {
                        setJobs((prev) =>
                          prev.map((j) =>
                            j.id === job.id
                              ? {
                                  ...j,
                                  status: j.status === 'Open' ? 'Paused' : 'Open',
                                }
                              : j
                          )
                        );
                      }}
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        job.status === 'Open'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                      type="button"
                    >
                      {job.status}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-slate-700">{job.applicants}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors"
          onClick={() => {
            const id = `cj-${jobs.length + 1}`;
            setJobs([
              ...jobs,
              {
                id,
                title: 'New Role (sample)',
                location: 'Remote',
                type: 'Full-time',
                salary: '$80K - $100K',
                status: 'Open',
                applicants: 0,
              },
            ]);
          }}
        >
          + Add Job (sample)
        </button>
      </div>
    </div>
  );
}

