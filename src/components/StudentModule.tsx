import { useEffect, useMemo, useState } from 'react';
import { supabase, Student, Payment } from '../lib/supabase';

import { CompanyJobPostings } from './CompanyJobPostings';

import { useAuth } from '../contexts/AuthContext';
import {
  Edit2,
  Save,
  X,
  Award,
  Zap,
  Target,
  Calendar,
  MapPin,
  Mail,
  Phone,
  Globe,
  Briefcase,
  Star,
  GraduationCap,
  Plus,
  Users,
  Heart,
  Eye,
  MessageSquare,
  Linkedin,
  Github,
  Twitter,
  CheckCircle,
  Clock,
  Download,
  DollarSign,
  Flame,
  BarChart3,
  User2,
  Bell,
  TrendingUp,
  Lightbulb,
} from 'lucide-react';

export type StudentTab =
  | 'my-profile'
  | 'profile'
  | 'recommendations'
  | 'jobs'
  | 'payments';

interface StudentProfileData {
  id?: string;
  user_id?: string;
  name?: string;
  college?: string;
  skills?: string[];
  certifications?: string[];
  gpa?: number;
  major?: string;
  bio?: string;
  phone?: string;
  location?: string;
  website?: string;
  achievements?: string[];
  projects?: Array<{ title: string; description: string; link?: string }>;
  total_earnings?: number;
  experience?: Array<{ title: string; company: string; duration: string; description?: string }>;
  languages?: Array<{ language: string; proficiency: string }>;
  careerInterests?: string[];
  availability?: string;
  socialLinks?: { linkedin?: string; github?: string; twitter?: string };
  resume?: string;
}

export function StudentProfile({
  activePage = 'profile',
}: {
  activePage?: StudentTab;
}) {
  const { profile, user } = useAuth();
  const [student, setStudent] = useState<StudentProfileData | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editData, setEditData] = useState<StudentProfileData | null>(null);

  const completionPercent = useMemo(() => {
    if (!editData) return 30;
    let filled = 0;
    let total = 0;
    
    const fields = ['name', 'college', 'major', 'gpa', 'bio', 'phone', 'location', 'website'];
    fields.forEach(field => {
      total++;
      if ((editData as any)[field]) filled++;
    });
    
    return Math.round((filled / total) * 100);
  }, [editData]);

  useEffect(() => {
    const fetchStudentData = async () => {
      if (!user) return;
      const { data } = await supabase
        .from('students')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (data) {
        setStudent(data);
        setEditData(data);
      }
    };

    fetchStudentData();
  }, [user]);

  const handleSaveProfile = async () => {
    if (!user || !editData) return;
    
    try {
      await supabase
        .from('students')
        .update(editData)
        .eq('user_id', user.id);
      
      setStudent(editData);
      setIsEditMode(false);
    } catch (error) {
      console.error('Failed to save profile:', error);
    }
  };

  return (
    <div className="space-y-6">
      {activePage === 'my-profile' && (
        <div className="space-y-6">
          {/* Welcome Header */}
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-xl shadow-lg p-8 text-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white/80 mb-2">Welcome back,</p>
                <h1 className="text-4xl font-bold mb-2">{profile?.name?.split(' ')[0] || 'Student'}</h1>
                <p className="text-white/90 text-lg">Let's build your professional profile</p>
              </div>
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <User2 size={40} />
              </div>
            </div>
          </div>

          {/* Profile Completion Progress */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-900">Profile Status</h3>
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 flex items-center justify-center">
                  <BarChart3 size={20} className="text-blue-600" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">Completion</span>
                  <span className="text-xl font-bold text-blue-600">{completionPercent}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all"
                    style={{ width: `${completionPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-900">Views</h3>
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 flex items-center justify-center">
                  <Eye size={20} className="text-purple-600" />
                </div>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-slate-900">4.5K</span>
                <span className="text-sm text-green-600 font-semibold mb-1">↑ 23% this month</span>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-900">Engagement</h3>
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 flex items-center justify-center">
                  <TrendingUp size={20} className="text-emerald-600" />
                </div>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-slate-900">1.2K</span>
                <span className="text-sm text-green-600 font-semibold mb-1">↑ 15% this week</span>
              </div>
            </div>
          </div>

          {/* Profile Setup Checklist */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <CheckCircle size={22} className="text-blue-600" />
              Complete Your Profile
            </h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                <div className="flex-grow">
                  <p className="font-medium text-slate-900">Basic Information</p>
                  <p className="text-sm text-slate-600">Name, college, and major</p>
                </div>
                <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded">Done</span>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200 hover:shadow-md transition-shadow cursor-pointer">
                <div className="w-6 h-6 rounded-full border-2 border-blue-400 flex-shrink-0 mt-0.5 flex items-center justify-center">
                  <span className="text-xs font-bold text-blue-600">2</span>
                </div>
                <div className="flex-grow">
                  <p className="font-medium text-slate-900">Add Skills & Expertise</p>
                  <p className="text-sm text-slate-600">Showcase your technical abilities</p>
                </div>
                <span className="text-xs font-semibold text-blue-600">In Progress</span>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200 hover:shadow-md transition-shadow cursor-pointer">
                <div className="w-6 h-6 rounded-full border-2 border-slate-400 flex-shrink-0 mt-0.5 flex items-center justify-center">
                  <span className="text-xs font-bold text-slate-600">3</span>
                </div>
                <div className="flex-grow">
                  <p className="font-medium text-slate-900">Add Work Experience</p>
                  <p className="text-sm text-slate-600">Share your professional background</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200 hover:shadow-md transition-shadow cursor-pointer">
                <div className="w-6 h-6 rounded-full border-2 border-slate-400 flex-shrink-0 mt-0.5 flex items-center justify-center">
                  <span className="text-xs font-bold text-slate-600">4</span>
                </div>
                <div className="flex-grow">
                  <p className="font-medium text-slate-900">Add Projects & Portfolio</p>
                  <p className="text-sm text-slate-600">Display your best work</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200 hover:shadow-md transition-shadow cursor-pointer">
                <div className="w-6 h-6 rounded-full border-2 border-slate-400 flex-shrink-0 mt-0.5 flex items-center justify-center">
                  <span className="text-xs font-bold text-slate-600">5</span>
                </div>
                <div className="flex-grow">
                  <p className="font-medium text-slate-900">Set Career Preferences</p>
                  <p className="text-sm text-slate-600">Help companies find you</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl shadow-sm border border-amber-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                  <Award size={20} className="text-amber-600" />
                </div>
                <h3 className="font-semibold text-slate-900">Add Certifications</h3>
              </div>
              <p className="text-sm text-slate-600 mb-3">Showcase your AWS, Google Cloud, and industry certifications</p>
              <button className="text-sm font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1">
                <Plus size={16} /> Add Now
              </button>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl shadow-sm border border-emerald-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <Target size={20} className="text-emerald-600" />
                </div>
                <h3 className="font-semibold text-slate-900">Set Career Goals</h3>
              </div>
              <p className="text-sm text-slate-600 mb-3">Define your learning path and career aspirations</p>
              <button className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                <Plus size={16} /> Add Now
              </button>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-sm border border-blue-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Briefcase size={20} className="text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900">Upload Resume</h3>
              </div>
              <p className="text-sm text-slate-600 mb-3">Add your resume for companies to download</p>
              <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                <Download size={16} /> Upload
              </button>
            </div>

            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl shadow-sm border border-rose-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center">
                  <Linkedin size={20} className="text-rose-600" />
                </div>
                <h3 className="font-semibold text-slate-900">Link Social Profiles</h3>
              </div>
              <p className="text-sm text-slate-600 mb-3">Connect LinkedIn, GitHub, and Twitter</p>
              <button className="text-sm font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1">
                <Plus size={16} /> Link Now
              </button>
            </div>
          </div>

          {/* Recommendations & Tips */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl shadow-lg p-6 text-white">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Lightbulb size={22} className="text-yellow-400" />
              Tips to Boost Your Profile
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white/10 rounded-lg border border-white/20">
                <p className="font-semibold text-white mb-2">📸 Professional Photo</p>
                <p className="text-sm text-white/80">Use a clear, professional headshot to increase profile views by 40%</p>
              </div>
              <div className="p-4 bg-white/10 rounded-lg border border-white/20">
                <p className="font-semibold text-white mb-2">✍️ Compelling Bio</p>
                <p className="text-sm text-white/80">Write a 2-3 line bio highlighting your unique value proposition</p>
              </div>
              <div className="p-4 bg-white/10 rounded-lg border border-white/20">
                <p className="font-semibold text-white mb-2">🔗 Portfolio Link</p>
                <p className="text-sm text-white/80">Add your portfolio or personal website to showcase your projects</p>
              </div>
              <div className="p-4 bg-white/10 rounded-lg border border-white/20">
                <p className="font-semibold text-white mb-2">⭐ 5+ Skills</p>
                <p className="text-sm text-white/80">Add at least 5 key skills to improve your chances of being discovered</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-blue-600 rounded-xl shadow-lg p-6 text-white text-center">
            <h3 className="text-xl font-bold mb-2">Ready to Complete Your Profile?</h3>
            <p className="text-blue-100 mb-4">Start building now and unlock more opportunities</p>
            <button className="px-6 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors">
              Edit Full Profile
            </button>
          </div>
        </div>
      )}
      {activePage === 'profile' && (
        <div className="space-y-4">
          {/* Profile Header Card */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-2xl font-bold text-blue-600">
                  {profile?.name?.charAt(0).toUpperCase() || 'S'}
                </div>
                <div>
                  <h1 className="text-3xl font-bold">{profile?.name || 'Student'}</h1>
                  <p className="text-blue-100">{student?.college || 'Add your college'}</p>
                  {student?.major && <p className="text-blue-100">{student.major}</p>}
                </div>
              </div>
              <button 
                onClick={() => {
                  setIsEditMode(true);
                  if (student) setEditData(student);
                }}
                className="px-4 py-2 rounded-lg bg-white text-blue-600 font-medium hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                <Edit2 size={16} />
                {isEditMode ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>
          </div>

          {/* Profile Completion */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-700">Profile Completion</h3>
              <span className="text-lg font-bold text-blue-600">{completionPercent}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
          </div>

          {/* Edit Profile Modal */}
          {isEditMode && editData && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-900">Edit Profile</h2>
                <button
                  onClick={() => setIsEditMode(false)}
                  className="p-1 hover:bg-slate-100 rounded"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={editData.name || ''}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">College</label>
                  <input
                    type="text"
                    value={editData.college || ''}
                    onChange={(e) => setEditData({ ...editData, college: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Major</label>
                  <input
                    type="text"
                    value={editData.major || ''}
                    onChange={(e) => setEditData({ ...editData, major: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">GPA</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="4.0"
                    value={editData.gpa || ''}
                    onChange={(e) => setEditData({ ...editData, gpa: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="3.8"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    value={editData.phone || ''}
                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={editData.location || ''}
                    onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Website/Portfolio</label>
                  <input
                    type="url"
                    value={editData.website || ''}
                    onChange={(e) => setEditData({ ...editData, website: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Bio</label>
                <textarea
                  value={editData.bio || ''}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tell us about yourself..."
                />
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t">
                <button
                  onClick={() => setIsEditMode(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Save size={16} />
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* Contact Information */}
          {!isEditMode && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Mail size={20} className="text-blue-600" />
                Contact Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {student?.phone && (
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">Phone</p>
                    <p className="text-sm font-medium text-slate-900 flex items-center gap-2 mt-1">
                      <Phone size={16} className="text-slate-400" />
                      {student.phone}
                    </p>
                  </div>
                )}
                {student?.location && (
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">Location</p>
                    <p className="text-sm font-medium text-slate-900 flex items-center gap-2 mt-1">
                      <MapPin size={16} className="text-slate-400" />
                      {student.location}
                    </p>
                  </div>
                )}
                {student?.website && (
                  <div className="md:col-span-2">
                    <p className="text-xs text-slate-500 uppercase tracking-wide">Website/Portfolio</p>
                    <a
                      href={student.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-2 mt-1"
                    >
                      <Globe size={16} />
                      {student.website}
                    </a>
                  </div>
                )}
                {student?.bio && (
                  <div className="md:col-span-2">
                    <p className="text-xs text-slate-500 uppercase tracking-wide">Bio</p>
                    <p className="text-sm text-slate-700 mt-1">{student.bio}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Academic Information */}
          {!isEditMode && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <GraduationCap size={20} className="text-blue-600" />
                Academic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4">
                  <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">Major</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">
                    {student?.major || '—'}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-4">
                  <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">GPA</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">
                    {student?.gpa ? student.gpa.toFixed(2) : '—'}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-4">
                  <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">College</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">
                    {student?.college || '—'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Skills Section */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Zap size={20} className="text-yellow-500" />
              Skills & Expertise
            </h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Python', 'Data Analysis'].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 text-sm font-medium text-blue-700 rounded-full hover:shadow-md transition-shadow"
                >
                  {skill}
                </span>
              ))}
            </div>
            <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              <Plus size={16} /> Add More Skills
            </button>
          </div>

          {/* Achievements & Certifications */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Award size={20} className="text-amber-500" />
              Achievements & Certifications
            </h3>
            <div className="space-y-3">
              {[
                { title: 'AWS Certified Developer', issuer: 'Amazon Web Services', date: '2024' },
                { title: 'Google Cloud Associate', issuer: 'Google Cloud', date: '2024' },
                { title: "Dean's List", issuer: 'College', date: '2023' },
              ].map((cert, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <Star size={20} className="text-yellow-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-grow">
                    <p className="font-semibold text-slate-900">{cert.title}</p>
                    <p className="text-sm text-slate-600">{cert.issuer} • {cert.date}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              <Plus size={16} /> Add Certification
            </button>
          </div>

          {/* Featured Projects */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Briefcase size={20} className="text-purple-600" />
              Featured Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: 'AI Learning Platform',
                  description: 'Built an intelligent tutoring system using React & ML',
                  link: '#',
                },
                {
                  title: 'Task Management App',
                  description: 'Collaborative tool with real-time updates using Firebase',
                  link: '#',
                },
              ].map((project, idx) => (
                <div
                  key={idx}
                  className="p-4 border border-slate-200 rounded-lg hover:shadow-lg hover:border-purple-300 transition-all"
                >
                  <h4 className="font-semibold text-slate-900">{project.title}</h4>
                  <p className="text-sm text-slate-600 mt-1">{project.description}</p>
                  <a
                    href={project.link}
                    className="text-sm text-purple-600 hover:text-purple-700 font-medium mt-2 inline-block"
                  >
                    View Project →
                  </a>
                </div>
              ))}
            </div>
            <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              <Plus size={16} /> Add Project
            </button>
          </div>

          {/* Goals & Learning Path */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Target size={20} className="text-green-600" />
              Learning Goals & Path
            </h3>
            <div className="space-y-3">
              {[
                { goal: 'Master Web Development', progress: 75, target: 'Q3 2024' },
                { goal: 'Complete AWS Certification', progress: 60, target: 'Q4 2024' },
                { goal: 'Build 3 Portfolio Projects', progress: 33, target: 'Q2 2024' },
              ].map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <p className="font-medium text-slate-900">{item.goal}</p>
                    <span className="text-xs font-semibold text-slate-600">{item.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        item.progress > 70
                          ? 'bg-green-500'
                          : item.progress > 40
                          ? 'bg-yellow-500'
                          : 'bg-blue-500'
                      }`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-600 flex items-center gap-1">
                    <Calendar size={14} /> Target: {item.target}
                  </p>
                </div>
              ))}
            </div>
            <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              <Plus size={16} /> Add New Goal
            </button>
          </div>

          {/* Social Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-sm border border-blue-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">Connections</p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">342</p>
                </div>
                <Users size={24} className="text-blue-400" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl shadow-sm border border-red-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">Likes</p>
                  <p className="text-2xl font-bold text-red-600 mt-1">1.2K</p>
                </div>
                <Heart size={24} className="text-red-400" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl shadow-sm border border-purple-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">Views</p>
                  <p className="text-2xl font-bold text-purple-600 mt-1">4.5K</p>
                </div>
                <Eye size={24} className="text-purple-400" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl shadow-sm border border-orange-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">Posts</p>
                  <p className="text-2xl font-bold text-orange-600 mt-1">28</p>
                </div>
                <MessageSquare size={24} className="text-orange-400" />
              </div>
            </div>
          </div>

          {/* Work Experience Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Briefcase size={20} className="text-indigo-600" />
              Work Experience
            </h3>
            <div className="space-y-4">
              {[
                {
                  title: 'Frontend Developer Intern',
                  company: 'TechCorp',
                  duration: 'Jun 2024 - Present',
                  description: 'Building responsive web interfaces with React and TypeScript',
                },
                {
                  title: 'Junior Full-Stack Developer',
                  company: 'StartUp Labs',
                  duration: 'Jan 2024 - May 2024',
                  description: 'Developed REST APIs and optimized database queries',
                },
                {
                  title: 'Web Development Freelancer',
                  company: 'Self-Employed',
                  duration: 'Jun 2023 - Dec 2023',
                  description: 'Created custom websites for small businesses',
                },
              ].map((exp, idx) => (
                <div key={idx} className="relative pl-6 pb-4 border-l-2 border-indigo-300 last:pb-0">
                  <div className="absolute left-[-8px] top-1 w-4 h-4 bg-indigo-600 rounded-full border-4 border-white" />
                  <div>
                    <p className="font-semibold text-slate-900">{exp.title}</p>
                    <p className="text-sm text-slate-600">{exp.company}</p>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                      <Calendar size={14} /> {exp.duration}
                    </p>
                    <p className="text-sm text-slate-700 mt-2">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              <Plus size={16} /> Add Experience
            </button>
          </div>

          {/* Languages */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Globe size={20} className="text-green-600" />
              Languages & Proficiency
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { language: 'English', proficiency: 'Fluent', level: 100 },
                { language: 'Spanish', proficiency: 'Intermediate', level: 65 },
                { language: 'French', proficiency: 'Basic', level: 40 },
              ].map((lang, idx) => (
                <div key={idx} className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-medium text-slate-900">{lang.language}</p>
                    <span className="text-xs font-semibold text-slate-600">{lang.proficiency}</span>
                  </div>
                  <div className="w-full bg-slate-300 rounded-full h-1.5">
                    <div
                      className="bg-gradient-to-r from-green-400 to-emerald-500 h-1.5 rounded-full"
                      style={{ width: `${lang.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              <Plus size={16} /> Add Language
            </button>
          </div>

          {/* Badges & Achievements */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Flame size={20} className="text-red-500" />
              Badges & Achievements
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: '🚀', label: 'Fast Learner', earned: true },
                { icon: '💡', label: 'Problem Solver', earned: true },
                { icon: '⭐', label: 'Top Performer', earned: true },
                { icon: '🏆', label: 'Team Player', earned: false },
                { icon: '🔥', label: '7-Day Streak', earned: true },
                { icon: '🌟', label: 'Innovation', earned: false },
                { icon: '✅', label: 'Goal Achiever', earned: true },
                { icon: '📈', label: 'Growth Mindset', earned: false },
              ].map((badge, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-lg text-center border-2 transition-all ${
                    badge.earned
                      ? 'bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-300'
                      : 'bg-slate-50 border-slate-300 opacity-50'
                  }`}
                >
                  <div className="text-2xl mb-1">{badge.icon}</div>
                  <p className="text-xs font-semibold text-slate-700">{badge.label}</p>
                  {!badge.earned && <p className="text-xs text-slate-500 mt-1">Locked</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Career Interests */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Target size={20} className="text-emerald-600" />
              Career Interests & Preferences
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-slate-700 mb-2">Job Roles</p>
                <div className="flex flex-wrap gap-2">
                  {['Frontend Developer', 'Full-Stack Developer', 'Tech Lead', 'Startup Co-founder'].map((role) => (
                    <span
                      key={role}
                      className="px-3 py-1.5 bg-emerald-50 border border-emerald-300 text-sm font-medium text-emerald-700 rounded-full"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700 mb-2">Industries</p>
                <div className="flex flex-wrap gap-2">
                  {['SaaS', 'FinTech', 'AI/ML', 'E-commerce'].map((industry) => (
                    <span key={industry} className="px-3 py-1.5 bg-blue-50 border border-blue-300 text-sm font-medium text-blue-700 rounded-full">
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700 mb-2">Expected Salary Range</p>
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <DollarSign size={16} className="text-green-600" />
                  <span>$60K - $80K / year</span>
                </div>
              </div>
            </div>
            <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              <Edit2 size={16} /> Edit Preferences
            </button>
          </div>

          {/* Availability & Openness */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-sm border border-green-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Clock size={20} className="text-green-600" />
                Availability
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-white rounded-lg">
                  <span className="text-sm font-medium text-slate-700">Status</span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full flex items-center gap-1">
                    <CheckCircle size={14} /> Open to Offers
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 bg-white rounded-lg">
                  <span className="text-sm font-medium text-slate-700">Start Date</span>
                  <span className="text-sm font-medium text-slate-900">June 2024</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-white rounded-lg">
                  <span className="text-sm font-medium text-slate-700">Work Type</span>
                  <span className="text-sm font-medium text-slate-900">Full-time, Remote</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl shadow-sm border border-violet-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Download size={20} className="text-purple-600" />
                Resume & Documents
              </h3>
              <div className="space-y-2">
                <div className="p-3 bg-white rounded-lg border-2 border-dashed border-purple-300 text-center">
                  <p className="text-sm font-medium text-slate-900">Resume_2024.pdf</p>
                  <p className="text-xs text-slate-600 mt-1">Updated 2 weeks ago</p>
                </div>
                <button className="w-full py-2 text-sm font-medium text-purple-600 hover:bg-purple-50 rounded-lg border border-purple-300 transition-colors">
                  Upload New Resume
                </button>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Globe size={20} className="text-slate-600" />
              Social & Professional Links
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <a
                href="#"
                className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-300 hover:shadow-md transition-all flex items-center gap-3"
              >
                <Linkedin size={24} className="text-blue-700" />
                <div>
                  <p className="text-xs text-slate-600">LinkedIn</p>
                  <p className="font-medium text-slate-900">View Profile</p>
                </div>
              </a>
              <a
                href="#"
                className="p-4 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg border border-slate-400 hover:shadow-md transition-all flex items-center gap-3"
              >
                <Github size={24} className="text-slate-700" />
                <div>
                  <p className="text-xs text-slate-600">GitHub</p>
                  <p className="font-medium text-slate-900">30 Repos</p>
                </div>
              </a>
              <a
                href="#"
                className="p-4 bg-gradient-to-br from-sky-50 to-sky-100 rounded-lg border border-sky-300 hover:shadow-md transition-all flex items-center gap-3"
              >
                <Twitter size={24} className="text-sky-500" />
                <div>
                  <p className="text-xs text-slate-600">Twitter</p>
                  <p className="font-medium text-slate-900">@username</p>
                </div>
              </a>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Heart size={20} className="text-rose-500" />
              Recommendations & Testimonials
            </h3>
            <div className="space-y-4">
              {[
                {
                  name: 'Sarah Chen',
                  title: 'Engineering Manager at TechCorp',
                  text: 'Amazing developer! Great communication skills and always delivers on time.',
                  avatar: 'SC',
                  rating: 5,
                },
                {
                  name: 'Mike Johnson',
                  title: 'CTO at StartUp Labs',
                  text: 'Exceptional problem-solving abilities. A true asset to any team.',
                  avatar: 'MJ',
                  rating: 5,
                },
              ].map((rec, idx) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-start gap-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {rec.avatar}
                    </div>
                    <div className="flex-grow">
                      <p className="font-semibold text-slate-900">{rec.name}</p>
                      <p className="text-xs text-slate-600">{rec.title}</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700">{rec.text}</p>
                  <div className="flex gap-1 mt-2">
                    {[...Array(rec.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              <Plus size={16} /> Request Recommendation
            </button>
          </div>

          {/* Mentor Connections */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <User2 size={20} className="text-indigo-600" />
              Suggested Mentors
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  name: 'David Williams',
                  title: 'Sr. Software Architect',
                  company: 'Google',
                  expertise: ['System Design', 'Leadership', 'Web Tech'],
                  match: 92,
                },
                {
                  name: 'Emily Rodriguez',
                  title: 'Product Lead',
                  company: 'Meta',
                  expertise: ['Product Strategy', 'Growth', 'Analytics'],
                  match: 87,
                },
              ].map((mentor, idx) => (
                <div key={idx} className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-slate-900">{mentor.name}</p>
                      <p className="text-xs text-slate-600">{mentor.title} at {mentor.company}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-600">Match</p>
                      <p className="text-lg font-bold text-indigo-600">{mentor.match}%</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {mentor.expertise.map((exp) => (
                      <span key={exp} className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">
                        {exp}
                      </span>
                    ))}
                  </div>
                  <button className="w-full py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-100 rounded border border-indigo-300 transition-colors">
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Analytics */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <BarChart3 size={20} className="text-teal-600" />
              Performance Analytics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-slate-700 mb-2">Skill Strength</p>
                <div className="space-y-2">
                  {[
                    { skill: 'React', score: 92 },
                    { skill: 'JavaScript', score: 88 },
                    { skill: 'UI/UX Design', score: 75 },
                  ].map((item) => (
                    <div key={item.skill} className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-600 w-24">{item.skill}</span>
                      <div className="flex-grow bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-teal-400 to-cyan-500 h-2 rounded-full"
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-600 w-8 text-right">{item.score}%</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700 mb-2">Growth Metrics</p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                    <span className="text-sm text-slate-700">Profile Views (This Month)</span>
                    <span className="font-bold text-teal-600">+45%</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                    <span className="text-sm text-slate-700">Skill Endorsements</span>
                    <span className="font-bold text-teal-600">+128</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                    <span className="text-sm text-slate-700">Engagement Rate</span>
                    <span className="font-bold text-teal-600">8.5%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activePage === 'recommendations' && (
        <div className="space-y-6">
          {/* Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
            <div className="flex flex-wrap gap-2">
              {['All', 'Technical', 'Leadership', 'Communication', 'Teamwork'].map((filter) => (
                <>
                  <button
                    key={filter}
                    className={`px-4 py-2 rounded-full font-medium text-sm transition-colors ${
                      filter === 'All'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {filter}
                  </button>
                </>
              ))}
            </div>
          </div>

          {/* Recommendations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                name: 'Sarah Chen',
                title: 'Engineering Manager',
                company: 'TechCorp',
                category: 'Technical',
                text: 'Exceptional problem-solving skills and attention to detail. A pleasure to work with!',
                rating: 5,
                date: '2024-05-15',
                avatar: 'SC',
              },
              {
                name: 'Mike Johnson',
                title: 'CTO',
                company: 'StartUp Labs',
                category: 'Leadership',
                text: 'Great communicator. Takes initiative and leads projects to successful completion.',
                rating: 5,
                date: '2024-04-20',
                avatar: 'MJ',
              },
              {
                name: 'Lisa Wong',
                title: 'Team Lead',
                company: 'DataFlow',
                category: 'Teamwork',
                text: 'Amazing team player. Always ready to help teammates and share knowledge.',
                rating: 5,
                date: '2024-03-10',
                avatar: 'LW',
              },
              {
                name: 'James Taylor',
                title: 'Product Manager',
                company: 'TechCorp',
                category: 'Communication',
                text: 'Excellent at explaining complex concepts clearly. Great for presentations!',
                rating: 4,
                date: '2024-02-28',
                avatar: 'JT',
              },
            ].map((rec, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-lg border border-slate-200 p-5 hover:shadow-lg hover:border-blue-300 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                      {rec.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{rec.name}</p>
                      <p className="text-xs text-slate-600">{rec.title} at {rec.company}</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded-full">
                    {rec.category}
                  </span>
                </div>
                <p className="text-sm text-slate-700 mb-3">{rec.text}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {[...Array(rec.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-500">{rec.date}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Recommendation Statistics */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <BarChart3 size={20} className="text-emerald-600" />
              Your Recommendation Stats
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg border border-amber-200">
                <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">Total Recommendations</p>
                <p className="text-3xl font-bold text-amber-600 mt-2">12</p>
                <p className="text-xs text-slate-600 mt-1">+2 this month</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
                <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">Average Rating</p>
                <p className="text-3xl font-bold text-emerald-600 mt-2">4.8</p>
                <p className="text-xs text-slate-600 mt-1">Out of 5.0</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-violet-50 to-purple-50 rounded-lg border border-violet-200">
                <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">Endorsements</p>
                <p className="text-3xl font-bold text-violet-600 mt-2">487</p>
                <p className="text-xs text-slate-600 mt-1">+45 this month</p>
              </div>
            </div>
          </div>

          {/* Skills Endorsed */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Zap size={20} className="text-yellow-500" />
              Top Endorsed Skills
            </h3>
            <div className="space-y-3">
              {[
                { skill: 'React.js', endorsements: 145, category: 'Technical' },
                { skill: 'Problem Solving', endorsements: 98, category: 'Soft Skills' },
                { skill: 'JavaScript', endorsements: 87, category: 'Technical' },
                { skill: 'Communication', endorsements: 76, category: 'Soft Skills' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div>
                    <p className="font-medium text-slate-900">{item.skill}</p>
                    <p className="text-xs text-slate-600">{item.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900">{item.endorsements}</p>
                    <p className="text-xs text-slate-600">endorsements</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg border border-blue-300 transition-colors">
              Request More Endorsements
            </button>
          </div>

          {/* Request Recommendations */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-sm border border-blue-300 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <Heart size={20} className="text-red-500" />
              Request a Recommendation
            </h3>
            <p className="text-slate-600 mb-4">
              Get feedback from colleagues, managers, or clients about your skills and work style.
            </p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Enter email of person to request from"
                className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                placeholder="Add a personal message (optional)"
                rows={3}
                className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="w-full py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                <Plus size={16} /> Send Request
              </button>
            </div>
          </div>
        </div>
      )}

      {activePage === 'jobs' && (profile?.role === 'company_admin' ? <CompanyJobPostings /> : <JobBoard />)}



      {activePage === 'payments' && <PaymentSection student={student as any} />}
    </div>
  );
}

function JobBoard() {
  const allJobs = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp',
      type: 'Full-time',
      location: 'San Francisco, CA',
      salary: '$120K - $150K',
      description: 'Build scalable web applications with React and TypeScript',
      skills: ['React', 'TypeScript', 'Node.js', 'CSS'],
      posted: '2 days ago',
      applicants: 45,
      match: 95,
    },
    {
      id: '2',
      title: 'Frontend Developer Intern',
      company: 'TechCorp',
      type: 'Internship',
      location: 'Remote',
      salary: '$25/hour',
      description: 'Learn and grow with our mentorship program',
      skills: ['React', 'JavaScript', 'HTML/CSS'],
      posted: '1 week ago',
      applicants: 128,
      match: 88,
    },
    {
      id: '3',
      title: 'Full-Stack Developer',
      company: 'StartUp Labs',
      type: 'Full-time',
      location: 'New York, NY',
      salary: '$100K - $140K',
      description: 'Build products from scratch in a fast-paced environment',
      skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
      posted: '3 days ago',
      applicants: 62,
      match: 92,
    },
    {
      id: '4',
      title: 'Part-time Frontend Developer',
      company: 'StartUp Labs',
      type: 'Part-time',
      location: 'Remote',
      salary: '$40/hour',
      description: 'Flexible hours, work on exciting projects',
      skills: ['React', 'Vue.js', 'CSS'],
      posted: '5 days ago',
      applicants: 89,
      match: 85,
    },
    {
      id: '5',
      title: 'UI/UX Developer',
      company: 'DesignFlow',
      type: 'Full-time',
      location: 'Austin, TX',
      salary: '$90K - $130K',
      description: 'Create beautiful and functional user interfaces',
      skills: ['React', 'Figma', 'CSS', 'Accessibility'],
      posted: '1 day ago',
      applicants: 34,
      match: 78,
    },

    // Student-friendly part-time roles (non-technical)
    {
      id: '6',
      title: 'Restaurant Helper (Weekend Shifts)',
      company: 'Green Spoon Café',
      type: 'Part-time',
      location: 'Boston, MA',
      salary: '$14 - $18/hour',
      description: 'Assist with basic food prep, table reset, and customer service support during weekend shifts.',
      skills: ['Customer Service', 'Teamwork', 'Basic Hygiene', 'Communication'],
      posted: '2 days ago',
      applicants: 37,
      match: 82,
    },
    {
      id: '7',
      title: 'Library Assistant (Catalog Support)',
      company: 'City Public Library',
      type: 'Part-time',
      location: 'Chicago, IL',
      salary: '$13/hour',
      description: 'Help organize books, support simple catalog updates, and assist with checking in/out of items.',
      skills: ['Organization', 'Communication', 'Data Entry', 'Patience'],
      posted: '4 days ago',
      applicants: 51,
      match: 86,
    },
    {
      id: '8',
      title: 'Excel Data Entry Assistant',
      company: 'BrightWay Services',
      type: 'Part-time',
      location: 'Remote',
      salary: '$300 - $600/week',
      description: 'Update spreadsheets, verify entries, and maintain clean data for ongoing tasks.',
      skills: ['Excel', 'Attention to Detail', 'Basic Typing', 'Communication'],
      posted: '1 week ago',
      applicants: 74,
      match: 90,
    },
    {
      id: '9',
      title: 'Front Desk & Office Helper',
      company: 'Maple Street Clinics',
      type: 'Part-time',
      location: 'San Jose, CA',
      salary: '$15 - $17/hour',
      description: 'Welcome visitors, manage appointment check-ins, and help with simple office tasks.',
      skills: ['Customer Service', 'Communication', 'Organization', 'Basic Computer Skills'],
      posted: '3 days ago',
      applicants: 29,
      match: 79,
    },
    {
      id: '10',
      title: 'Event Staff (Set-up & Registration)',
      company: 'Campus Events Co.',
      type: 'Part-time',
      location: 'On-site',
      salary: '$120 - $160/day',
      description: 'Support event setup, help with registrations, and guide attendees during short shifts.',
      skills: ['Teamwork', 'Communication', 'Quick Learning', 'Responsibility'],
      posted: '5 days ago',
      applicants: 64,
      match: 84,
    },
    {
      id: '11',
      title: 'Data Labeling & Form Filling',
      company: 'Paperless Operations',
      type: 'Part-time',
      location: 'Remote',
      salary: '$10 - $14/hour',
      description: 'Fill forms and organize labeled data accurately. Training provided.',
      skills: ['Attention to Detail', 'Typing', 'Basic Excel/Docs', 'Time Management'],
      posted: '6 days ago',
      applicants: 91,
      match: 87,
    },
    {
      id: '12',
      title: 'Grocery Store Helper (Inventory Support)',
      company: 'FreshMart',
      type: 'Part-time',
      location: 'Seattle, WA',
      salary: '$14/hour',
      description: 'Assist with restocking shelves and basic inventory counting during evening hours.',
      skills: ['Physical Stamina', 'Teamwork', 'Organization', 'Punctuality'],
      posted: '2 days ago',
      applicants: 22,
      match: 76,
    },
  ];

  const [selectedFilter, setSelectedFilter] = useState<string>('All Jobs');

  const filters = ['All Jobs', 'Full-time', 'Part-time', 'Internship', 'Remote', 'On-site'];

  const filteredJobs = useMemo(() => {
    if (selectedFilter === 'All Jobs') return allJobs;

    if (selectedFilter === 'Remote') {
      return allJobs.filter((j) => j.location && j.location.toLowerCase().includes('remote'));
    }

    if (selectedFilter === 'On-site') {
      return allJobs.filter((j) => !(j.location && j.location.toLowerCase().includes('remote')));
    }

    // Full-time, Part-time, Internship
    return allJobs.filter((j) => j.type === selectedFilter);
  }, [selectedFilter]);

  return (
    <div className="space-y-6">
      {/* Job Search & Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Job Opportunities</h2>
            <p className="text-sm text-slate-600">Browse curated roles matching your profile and skills.</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-600">Showing</div>
            <div className="text-xl font-bold text-slate-900">{filteredJobs.length} / {allJobs.length}</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search jobs, companies, skills..."
              className="flex-grow px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
              Search
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 items-center">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3 py-1 text-sm rounded-full transition-colors border border-slate-300 ${
                  selectedFilter === filter
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                }`}
              >
                {filter}
              </button>
            ))}

            <div className="ml-auto text-xs text-slate-500">Tip: Click a pill to filter jobs</div>
          </div>
        </div>
      </div>

      {/* Job Listings */}
      {filteredJobs.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
          <p className="text-lg font-semibold text-slate-900">No jobs found</p>
          <p className="text-sm text-slate-600 mt-2">Try clearing filters or broaden your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-xl transform hover:-translate-y-1 transition-all p-5 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold">
                    {job.company
                      .split(' ')
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join('')}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-slate-900">{job.title}</h3>
                      <span className="px-2 py-0.5 text-xs font-semibold bg-blue-100 text-blue-700 rounded-full">{job.type}</span>
                      {job.match && job.match > 90 && (
                        <span className="px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-700 rounded-full flex items-center gap-1">
                          <Flame size={12} /> {job.match}%
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 font-medium">{job.company}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">Apply</button>
                </div>
              </div>

              <p className="text-sm text-slate-700">{job.description}</p>

              <div className="flex flex-wrap gap-3 items-center text-sm text-slate-600">
                {job.location && (
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-slate-400" />
                    {job.location}
                  </div>
                )}

                {job.salary && (
                  <div className="flex items-center gap-2">
                    <DollarSign size={16} className="text-green-600" />
                    {job.salary}
                  </div>
                )}

                {job.posted && (
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-slate-400" />
                    {job.posted}
                  </div>
                )}

                {job.applicants && (
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-slate-400" />
                    {job.applicants} applied
                  </div>
                )}
              </div>

              {job.skills && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {job.skills.map((skill) => (
                    <span key={skill} className="px-2 py-1 text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200 rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Job Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-sm border border-blue-200 p-6">
          <h4 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Jobs Matching</h4>
          <p className="text-3xl font-bold text-blue-600 mt-2">42</p>
          <p className="text-xs text-slate-600 mt-1">Based on your profile</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl shadow-sm border border-purple-200 p-6">
          <h4 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Applications</h4>
          <p className="text-3xl font-bold text-purple-600 mt-2">7</p>
          <p className="text-xs text-slate-600 mt-1">Pending responses</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl shadow-sm border border-emerald-200 p-6">
          <h4 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Profile Strength</h4>
          <p className="text-3xl font-bold text-emerald-600 mt-2">85%</p>
          <p className="text-xs text-slate-600 mt-1">Improve visibility</p>
        </div>
      </div>

      {/* Recommended Jobs Alert */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl shadow-sm border border-indigo-300 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-2 flex items-center gap-2">
          <Lightbulb size={20} className="text-indigo-600" />
          Smart Job Recommendations
        </h3>
        <p className="text-slate-700 mb-4">
          Based on your skills and career interests, we found these perfect matches for you:
        </p>
        <div className="space-y-2">
          <div className="p-3 bg-white rounded-lg border border-indigo-200">
            <p className="font-medium text-slate-900">Senior React Developer at Google</p>
            <p className="text-sm text-slate-600">
              Matches 98% of your skills | $180K-$220K | Mountain View, CA
            </p>
          </div>
          <div className="p-3 bg-white rounded-lg border border-indigo-200">
            <p className="font-medium text-slate-900">Tech Lead at Amazon</p>
            <p className="text-sm text-slate-600">
              Matches 95% of your skills | $150K-$200K | Seattle, WA
            </p>
          </div>
        </div>
        <button className="mt-4 w-full py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors">
          View All Recommendations
        </button>
      </div>

      {/* Salary Guide */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <TrendingUp size={20} className="text-orange-600" />
          Salary Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { role: 'Junior Frontend Dev', salary: '$60K - $90K', level: 'Entry' },
            { role: 'Mid-Level Frontend Dev', salary: '$90K - $130K', level: 'Mid' },
            { role: 'Senior Frontend Dev', salary: '$130K - $180K', level: 'Senior' },
          ].map((item) => (
            <div key={item.role} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">{item.role}</p>
              <p className="text-xl font-bold text-orange-600 mt-1">{item.salary}</p>
              <p className="text-xs text-slate-600 mt-2">{item.level} Level</p>
            </div>
          ))}
        </div>
      </div>

      {/* Job Alerts */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Bell size={20} className="text-red-500" />
          Job Alerts & Notifications
        </h3>
        <div className="space-y-3">
          {[
            { alert: 'New internships at top tech companies', frequency: 'Weekly' },
            { alert: 'Remote-only positions matching your skills', frequency: 'Daily' },
            { alert: 'Startups in your target industries', frequency: 'As they appear' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-sm text-slate-900 font-medium">{item.alert}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-600">{item.frequency}</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PaymentSection({ student }: { student: Student | null }) {
  const payments: Array<{
    id: string;
    company: string;
    amount: number;
    status: Payment['status'] | 'completed' | 'pending' | 'processing';
    date: string;
    type: string;
  }> = [
    {
      id: 'p1',
      company: 'TechCorp',
      amount: 350,
      status: 'completed',
      date: '2024-01-15',
      type: 'weekly',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm text-emerald-100">Available Balance</div>
            <div className="text-3xl font-bold">
              ${((student as any)?.total_earnings || 2450).toLocaleString()}
            </div>
          </div>
          <button className="px-4 py-2 rounded-lg bg-white text-emerald-700 text-sm font-medium hover:bg-emerald-50 transition-colors">
            Withdraw
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900">Payment History</h2>
        <div className="overflow-x-auto mt-4">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Company</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Date</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id} className="border-b border-slate-100">
                  <td className="py-3 px-4 text-slate-800 font-medium">{p.company}</td>
                  <td className="py-3 px-4 text-slate-700">${p.amount}</td>
                  <td className="py-3 px-4 text-slate-600">{p.date}</td>
                  <td className="py-3 px-4">
                    <span className="text-xs font-medium text-blue-700 bg-blue-50 px-2 py-1 rounded-full">
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

