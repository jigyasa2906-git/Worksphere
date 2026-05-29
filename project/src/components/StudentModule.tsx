import { useEffect, useMemo, useState } from 'react';
import { supabase, Student, Payment } from '../lib/supabase';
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
  Rocket,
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
    fields.forEach((field) => {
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
      await supabase.from('students').update(editData).eq('user_id', user.id);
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

          {/* Quick Actions (static) */}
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

          {/* Start My Profile CTA */}
          {completionPercent < 50 && (
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Rocket size={32} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-1">Start Your Professional Profile</h2>
                    <p className="text-emerald-100">Complete your profile to stand out and get discovered by top companies</p>
                  </div>
                </div>
                <button className="px-6 py-3 bg-white text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-colors whitespace-nowrap flex items-center gap-2">
                  <Zap size={18} />
                  Get Started
                </button>
              </div>
            </div>
          )}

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
                <button onClick={() => setIsEditMode(false)} className="p-1 hover:bg-slate-100 rounded">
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
                  <p className="text-lg font-bold text-slate-900 mt-1">{student?.major || '—'}</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-4">
                  <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">GPA</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">{student?.gpa ? student.gpa.toFixed(2) : '—'}</p>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-4">
                  <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">College</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">{student?.college || '—'}</p>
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
                    <p className="text-sm text-slate-600">
                      {cert.issuer} • {cert.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              <Plus size={16} /> Add Certification
            </button>
          </div>
        </div>
      )}

      {/* Keep remaining tabs minimal to avoid build break */}
      {activePage === 'recommendations' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <Heart size={20} className="text-rose-500" />
              Recommendations & Testimonials
            </h3>
            <p className="text-sm text-slate-600 mt-2">Placeholder content.</p>
          </div>
        </div>
      )}

      {activePage === 'jobs' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">Jobs placeholder.</div>
      )}

      {activePage === 'payments' && <PaymentSection student={student as any} />}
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
                    <span className="text-xs font-medium text-blue-700 bg-blue-50 px-2 py-1 rounded-full">{p.status}</span>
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

