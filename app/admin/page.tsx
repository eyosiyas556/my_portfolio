'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import SkillControlCenter, { SkillItem } from '@/components/SkillControlCenter';
import {
  LayoutDashboard,
  User,
  Briefcase,
  FolderKanban,
  Layers,
  GitBranch,
  MessageSquareQuote,
  Mail,
  Inbox,
  ArrowUpRight,
  RefreshCw,
  Plus,
  X,
  Upload,
  Trash2,
  Pencil,
  CheckCircle2,
  AlertCircle,
  Lock,
} from 'lucide-react';

interface ExperienceRecord {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
  type: string;
}

interface ProjectRecord {
  id: number;
  title: string;
  slug: string;
  description: string;
  tech_stack: string[] | string;
  github_url?: string | null;
  live_url?: string | null;
  image_url?: string | null;
}

interface TestimonialRecord {
  id: number;
  quote: string;
  author: string;
  role: string;
  avatar?: string | null;
}

interface MessageRecord {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at?: string;
}

interface StatusState {
  loading: boolean;
  success: string;
  error: string;
}

function getErrorMessage(err: unknown, fallback = 'Something went wrong'): string {
  return err instanceof Error ? err.message : fallback;
}

function extractGithubUsername(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim().replace(/\/+$/, '');
  const match = trimmed.match(/github\.com\/([^/?#]+)/i);
  if (match?.[1]) return match[1];
  return /^[a-z0-9-]+$/i.test(trimmed) ? trimmed : null;
}

const inputClass =
  'w-full rounded-xl px-3.5 py-2.5 text-sm border bg-white dark:bg-[var(--bg)] border-[var(--border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:outline-none focus:border-[#2B54E8] focus:ring-2 focus:ring-[#2B54E8]/15 dark:focus:border-[#5B7CFA] dark:focus:ring-[#5B7CFA]/20 transition';

const labelClass = 'block text-xs font-semibold text-[var(--text)] mb-1.5';

const primaryBtnClass =
  'inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#2B54E8] text-white hover:bg-[#1E43CC] transition-colors shadow-xs disabled:opacity-50 cursor-pointer';

const secondaryBtnClass =
  'inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border border-[var(--border)] bg-white dark:bg-[var(--bg)] text-[var(--text)] hover:border-[#2B54E8]/40 dark:hover:border-[#5B7CFA]/40 transition-colors cursor-pointer';

const sectionCardClass =
  'scroll-mt-24 rounded-2xl bg-white dark:bg-[var(--bg-card)] border border-[var(--border)] p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-5';

export default function AdminDashboard() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeNav, setActiveNav] = useState('overview');
  const [refreshing, setRefreshing] = useState(false);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [projectUploading, setProjectUploading] = useState(false);
  const [testimonialUploading, setTestimonialUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Collections
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>([]);
  const [experiences, setExperiences] = useState<ExperienceRecord[]>([]);
  const [messages, setMessages] = useState<MessageRecord[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);

  // Editing & collapsible form toggles
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
  const [editingTestimonialId, setEditingTestimonialId] = useState<number | null>(null);
  const [editingExperienceId, setEditingExperienceId] = useState<number | null>(null);
  const [showExpForm, setShowExpForm] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showTestimonialForm, setShowTestimonialForm] = useState(false);

  // Forms
  const [form, setForm] = useState({
    title: '',
    slug: '',
    description: '',
    tech_stack: '',
    github_url: '',
    live_url: '',
    image_url: '',
  });

  const [expForm, setExpForm] = useState({
    role: '',
    company: '',
    period: '',
    description: '',
    type: 'Education',
  });
  const [expStatus, setExpStatus] = useState<StatusState>({ loading: false, success: '', error: '' });

  const [testimonialForm, setTestimonialForm] = useState({
    quote: '',
    author: '',
    role: '',
    avatar: '',
  });
  const [testimonialStatus, setTestimonialStatus] = useState<StatusState>({
    loading: false,
    success: '',
    error: '',
  });

  const [profileForm, setProfileForm] = useState({
    full_name: 'Eyosiyas Fisseha Birhanie',
    title: 'Full-Stack Developer',
    bio: '',
    profile_image_url: '/eyosiyas.jpg',
    github_url: '',
    linkedin_url: '',
    telegram_url: '',
    instagram_url: '',
  });
  const [profileStatus, setProfileStatus] = useState<StatusState>({
    loading: false,
    success: '',
    error: '',
  });

  const [contactForm, setContactForm] = useState({
    email: 'eyosiyas@example.com',
    location: 'Adama, Ethiopia',
    availability_status: 'Available for Opportunities',
    phone: '',
  });
  const [contactStatus, setContactStatus] = useState<StatusState>({
    loading: false,
    success: '',
    error: '',
  });

  const fetchData = useCallback(async () => {
    setRefreshing(true);
    try {
      const [profileRes, skillsRes, projectsRes, testimonialsRes, expRes, contactRes] =
        await Promise.all([
          fetch('/api/profile'),
          fetch('/api/skills'),
          fetch('/api/projects'),
          fetch('/api/testimonials'),
          fetch('/api/experiences'),
          fetch('/api/contact'),
        ]);

      const [profileData, skillsData, projectsData, testimonialsData, expData, contactData] =
        await Promise.all([
          profileRes.json(),
          skillsRes.json(),
          projectsRes.json(),
          testimonialsRes.json(),
          expRes.json(),
          contactRes.json(),
        ]);

      if (profileData && !profileData.error) setProfileForm(profileData);
      if (Array.isArray(skillsData)) setSkills(skillsData);
      if (Array.isArray(projectsData)) setProjects(projectsData);
      if (Array.isArray(testimonialsData)) setTestimonials(testimonialsData);
      if (Array.isArray(expData)) setExperiences(expData);
      if (contactData && !contactData.error) setContactForm(contactData);

      setMessagesLoading(true);
      const messagesRes = await fetch('/api/messages');
      const messagesData = await messagesRes.json();
      if (Array.isArray(messagesData)) setMessages(messagesData);
    } catch (err) {
      console.error(err);
    } finally {
      setMessagesLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated, fetchData]);

  // Keep sidebar active state in sync while scrolling
  useEffect(() => {
    if (!isAuthenticated) return;
    const ids = ['overview', 'profile', 'experience', 'projects', 'skills', 'github', 'testimonials', 'contact', 'messages'];
    const handleScroll = () => {
      if (window.scrollY < 100) {
        setActiveNav('overview');
        return;
      }
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 180 && r.bottom >= 140) {
            setActiveNav(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isAuthenticated]);

  const scrollToSection = (id: string) => {
    setActiveNav(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const broadcastRefresh = () => {
    try {
      const channel = new BroadcastChannel('portfolio_updates');
      channel.postMessage('refresh');
      channel.close();
    } catch {
      // Ignore environments without BroadcastChannel
    }
    try {
      localStorage.setItem('portfolio_last_updated', Date.now().toString());
    } catch {
      // Ignore storage errors
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'eyosi@&123') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect admin password');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const uploadData = new FormData();
    uploadData.append('file', file);
    uploadData.append('password', password);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: uploadData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      const updatedProfile = { ...profileForm, profile_image_url: data.url };
      setProfileForm(updatedProfile);

      const saveRes = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...updatedProfile, password }),
      });

      if (!saveRes.ok) {
        const saveErr = await saveRes.json();
        throw new Error(saveErr.error || 'Failed to save uploaded photo');
      }

      setProfileStatus({
        loading: false,
        success: 'Profile photo uploaded and updated live!',
        error: '',
      });
      broadcastRefresh();
    } catch (err) {
      setProfileStatus({ loading: false, success: '', error: getErrorMessage(err) });
    } finally {
      setUploading(false);
    }
  };

  const handleProjectImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setProjectUploading(true);
    const uploadData = new FormData();
    uploadData.append('file', file);
    uploadData.append('password', password);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: uploadData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      setForm((prev) => ({ ...prev, image_url: data.url }));
      setSuccess('Project screenshot uploaded!');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setProjectUploading(false);
    }
  };

  const handleTestimonialAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setTestimonialUploading(true);
    const uploadData = new FormData();
    uploadData.append('file', file);
    uploadData.append('password', password);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: uploadData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      setTestimonialForm((prev) => ({ ...prev, avatar: data.url }));
    } catch (err) {
      setTestimonialStatus((prev) => ({ ...prev, error: getErrorMessage(err) }));
    } finally {
      setTestimonialUploading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileStatus({ loading: true, success: '', error: '' });
    try {
      const res = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...profileForm, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update profile');

      setProfileStatus({ loading: false, success: 'Profile saved successfully!', error: '' });
      broadcastRefresh();
    } catch (err) {
      setProfileStatus({ loading: false, success: '', error: getErrorMessage(err) });
    }
  };

  const handleUpdateContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus({ loading: true, success: '', error: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...contactForm, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update contact info');

      setContactStatus({ loading: false, success: 'Contact info saved successfully!', error: '' });
      broadcastRefresh();
    } catch (err) {
      setContactStatus({ loading: false, success: '', error: getErrorMessage(err) });
    }
  };

  const handleSaveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    setExpStatus({ loading: true, success: '', error: '' });

    const method = editingExperienceId ? 'PUT' : 'POST';
    const payload = editingExperienceId
      ? { ...expForm, id: editingExperienceId, password }
      : { ...expForm, password };

    try {
      const res = await fetch('/api/experiences', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save experience');

      setExpStatus({
        loading: false,
        success: editingExperienceId ? 'Entry updated!' : 'Entry added!',
        error: '',
      });
      broadcastRefresh();
      setExpForm({ role: '', company: '', period: '', description: '', type: 'Education' });
      setEditingExperienceId(null);
      setShowExpForm(false);
      fetchData();
    } catch (err) {
      setExpStatus({ loading: false, success: '', error: getErrorMessage(err) });
    }
  };

  const handleEditExperienceClick = (exp: ExperienceRecord) => {
    setEditingExperienceId(exp.id);
    setExpForm({
      role: exp.role || '',
      company: exp.company || '',
      period: exp.period || '',
      description: exp.description || '',
      type: exp.type || 'Education',
    });
    setShowExpForm(true);
    scrollToSection('experience');
  };

  const handleDeleteExperience = async (id: number) => {
    if (!confirm('Delete this experience entry?')) return;
    try {
      const res = await fetch(`/api/experiences?id=${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-password': password },
      });
      if (res.ok) {
        setExperiences((prev) => prev.filter((e) => e.id !== id));
        broadcastRefresh();
      } else {
        alert('Failed to delete experience.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const method = editingProjectId ? 'PUT' : 'POST';
    const payload = editingProjectId
      ? { ...form, id: editingProjectId, password }
      : { ...form, password };

    try {
      const res = await fetch('/api/projects', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save project');

      setSuccess(editingProjectId ? 'Project updated!' : 'Project added!');
      broadcastRefresh();
      setForm({
        title: '',
        slug: '',
        description: '',
        tech_stack: '',
        github_url: '',
        live_url: '',
        image_url: '',
      });
      setEditingProjectId(null);
      setShowProjectForm(false);
      fetchData();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleEditProjectClick = (proj: ProjectRecord) => {
    setEditingProjectId(proj.id);
    setForm({
      title: proj.title || '',
      slug: proj.slug || '',
      description: proj.description || '',
      tech_stack: Array.isArray(proj.tech_stack)
        ? proj.tech_stack.join(', ')
        : proj.tech_stack || '',
      github_url: proj.github_url || '',
      live_url: proj.live_url || '',
      image_url: proj.image_url || '',
    });
    setShowProjectForm(true);
    scrollToSection('projects');
  };

  const handleDeleteProject = async (id: number) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      const res = await fetch(`/api/projects?id=${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-password': password },
      });
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.id !== id));
        broadcastRefresh();
      } else {
        alert('Failed to delete project.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setTestimonialStatus({ loading: true, success: '', error: '' });

    const method = editingTestimonialId ? 'PUT' : 'POST';
    const payload = editingTestimonialId
      ? { ...testimonialForm, id: editingTestimonialId, password }
      : { ...testimonialForm, password };

    try {
      const res = await fetch('/api/testimonials', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save testimonial');

      setTestimonialStatus({
        loading: false,
        success: editingTestimonialId ? 'Testimonial updated!' : 'Testimonial added!',
        error: '',
      });
      broadcastRefresh();
      setTestimonialForm({ quote: '', author: '', role: '', avatar: '' });
      setEditingTestimonialId(null);
      setShowTestimonialForm(false);
      fetchData();
    } catch (err) {
      setTestimonialStatus({ loading: false, success: '', error: getErrorMessage(err) });
    }
  };

  const handleEditTestimonialClick = (t: TestimonialRecord) => {
    setEditingTestimonialId(t.id);
    setTestimonialForm({
      quote: t.quote || '',
      author: t.author || '',
      role: t.role || '',
      avatar: t.avatar || '',
    });
    setShowTestimonialForm(true);
    scrollToSection('testimonials');
  };

  const handleDeleteTestimonial = async (id: number) => {
    if (!confirm('Delete this testimonial?')) return;
    try {
      const res = await fetch(`/api/testimonials?id=${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-password': password },
      });
      if (res.ok) {
        setTestimonials((prev) => prev.filter((t) => t.id !== id));
        broadcastRefresh();
      } else {
        alert('Failed to delete testimonial.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteMessage = async (id: number) => {
    if (!confirm('Delete this message?')) return;
    try {
      const res = await fetch(`/api/messages?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m.id !== id));
      } else {
        alert('Failed to delete message.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const githubUsername = extractGithubUsername(profileForm.github_url);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'skills', label: 'Skills', icon: Layers },
    { id: 'github', label: 'GitHub', icon: GitBranch },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
    { id: 'contact', label: 'Contact & map', icon: Mail },
    { id: 'messages', label: 'Messages', icon: Inbox, badge: messages.length },
  ];

  // ── Login View ──────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] dark:bg-[var(--bg)] text-[var(--text)] flex items-center justify-center p-4 relative">
        <div className="absolute top-6 right-6">
          <ThemeToggle />
        </div>
        <form
          onSubmit={handleLogin}
          className="bg-white dark:bg-[var(--bg-card)] border border-[var(--border)] p-8 rounded-2xl w-full max-w-sm space-y-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#16233B] text-white flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-[#16233B] dark:text-[#f4f6fb]">
                Eyosiyas<span className="text-[#2B54E8]">.</span> Admin
              </h1>
              <p className="text-xs text-[var(--text-muted)]">Sign in to manage your portfolio</p>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label htmlFor="admin-password" className={labelClass}>
              Admin password
            </label>
            <input
              id="admin-password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
              required
            />
          </div>

          <button type="submit" className={`${primaryBtnClass} w-full py-2.5`}>
            Access Dashboard
          </button>

          <div className="text-center pt-1">
            <Link
              href="/"
              className="text-xs font-medium text-[var(--text-muted)] hover:text-[#2B54E8] dark:hover:text-[#7C96FF] transition-colors"
            >
              ← Back to portfolio
            </Link>
          </div>
        </form>
      </div>
    );
  }

  // ── Authenticated Dashboard ─────────────────────────────
  return (
    <div className="min-h-screen bg-[#F5F7FA] dark:bg-[var(--bg)] text-[var(--text)] flex flex-col lg:flex-row">
      {/* Desktop Deep Navy Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-[#16233B] text-white z-40">
        <div className="px-6 py-6 border-b border-white/10">
          <Link href="/" className="text-lg font-extrabold tracking-tight text-white">
            Eyosiyas<span className="text-[#5B7CFA]">.</span> Admin
          </Link>
          <p className="text-[11px] text-[#94A3B8] mt-0.5">Portfolio control panel</p>
        </div>

        <nav aria-label="Admin sections" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#2B54E8] text-white shadow-sm'
                    : 'text-[#CBD5E1] hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#2B54E8] text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 flex items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors"
          >
            <span>View site</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <ThemeToggle />
        </div>
      </aside>

      {/* Mobile Top Header & Horizontal Section Tabs */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#16233B] text-white shadow-md">
        <div className="px-4 py-3 flex items-center justify-between gap-3">
          <span className="text-base font-extrabold tracking-tight">
            Eyosiyas<span className="text-[#5B7CFA]">.</span> Admin
          </span>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 text-xs font-medium text-white"
            >
              Site <ArrowUpRight className="w-3 h-3" />
            </Link>
            <ThemeToggle />
          </div>
        </div>
        <nav
          aria-label="Admin sections"
          className="px-3 pb-2.5 flex items-center gap-1.5 overflow-x-auto"
        >
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors shrink-0 ${
                  isActive ? 'bg-[#2B54E8] text-white' : 'text-[#CBD5E1] hover:bg-white/10'
                }`}
              >
                {item.label}
                {typeof item.badge === 'number' && item.badge > 0 ? ` (${item.badge})` : ''}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-64 min-w-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
          {/* Top Overview Bar */}
          <section id="overview" className="scroll-mt-24 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#16233B] dark:text-[#f4f6fb]">
                  Dashboard
                </h1>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                  Manage everything shown on your portfolio
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Link href="/" className={secondaryBtnClass}>
                  <span>View site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    fetchData();
                    broadcastRefresh();
                  }}
                  disabled={refreshing}
                  className={primaryBtnClass}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                  <span>{refreshing ? 'Refreshing...' : 'Refresh live'}</span>
                </button>
              </div>
            </div>

            {/* 4 Live Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
              {[
                { label: 'Experience entries', value: experiences.length, target: 'experience' },
                { label: 'Projects', value: projects.length, target: 'projects' },
                { label: 'Skills', value: skills.length, target: 'skills' },
                { label: 'Testimonials', value: testimonials.length, target: 'testimonials' },
              ].map((stat) => (
                <button
                  key={stat.label}
                  type="button"
                  onClick={() => scrollToSection(stat.target)}
                  className="text-left rounded-2xl bg-white dark:bg-[var(--bg-card)] border border-[var(--border)] hover:border-[#2B54E8]/40 dark:hover:border-[#5B7CFA]/40 p-4 sm:p-5 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-medium text-[var(--text-muted)]">{stat.label}</p>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#16233B] dark:text-[#f4f6fb] mt-1 tabular-nums">
                    {stat.value}
                  </p>
                </button>
              ))}
            </div>
          </section>

          {/* 1. Profile Section */}
          <form id="profile" onSubmit={handleUpdateProfile} className={sectionCardClass}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#16233B] dark:text-[#f4f6fb]">
                  Profile
                </h2>
                <p className="text-xs text-[var(--text-muted)]">Hero section &amp; social links</p>
              </div>
              <button type="submit" disabled={profileStatus.loading} className={primaryBtnClass}>
                {profileStatus.loading ? 'Saving...' : 'Save'}
              </button>
            </div>

            {profileStatus.success && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{profileStatus.success}</span>
              </div>
            )}
            {profileStatus.error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{profileStatus.error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-[150px_minmax(0,1fr)] gap-6 items-start">
              {/* Arch Photo Preview + Upload */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-32 h-36 rounded-t-full rounded-b-2xl overflow-hidden border-2 border-[#2B54E8] dark:border-[#5B7CFA] bg-[var(--bg-card)] shadow-xs">
                  {profileForm.profile_image_url ? (
                    <img
                      src={profileForm.profile_image_url}
                      alt="Profile preview"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[var(--text-muted)] text-xs">
                      No photo
                    </div>
                  )}
                </div>
                <label className={`${secondaryBtnClass} text-xs py-1.5 px-3 w-full`}>
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploading ? 'Uploading...' : 'Change photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={uploading}
                    className="sr-only"
                  />
                </label>
              </div>

              {/* Fields */}
              <div className="space-y-4 min-w-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full name</label>
                    <input
                      type="text"
                      required
                      value={profileForm.full_name}
                      onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Title</label>
                    <input
                      type="text"
                      required
                      value={profileForm.title}
                      onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Bio</label>
                  <textarea
                    required
                    rows={3}
                    value={profileForm.bio}
                    onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>GitHub link</label>
                    <input
                      type="url"
                      placeholder="https://github.com/username"
                      value={profileForm.github_url || ''}
                      onChange={(e) => setProfileForm({ ...profileForm, github_url: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>LinkedIn link</label>
                    <input
                      type="url"
                      placeholder="Paste profile link"
                      value={profileForm.linkedin_url || ''}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, linkedin_url: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Telegram link</label>
                    <input
                      type="url"
                      placeholder="Paste profile link"
                      value={profileForm.telegram_url || ''}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, telegram_url: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Instagram link</label>
                    <input
                      type="url"
                      placeholder="Paste profile link"
                      value={profileForm.instagram_url || ''}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, instagram_url: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </div>
          </form>

          {/* 2. Experience & Education */}
          <section id="experience" className={sectionCardClass}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#16233B] dark:text-[#f4f6fb]">
                  Experience &amp; education
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Manage your work, freelance, and academic entries
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (showExpForm && !editingExperienceId) {
                    setShowExpForm(false);
                  } else {
                    setEditingExperienceId(null);
                    setExpForm({ role: '', company: '', period: '', description: '', type: 'Education' });
                    setShowExpForm(true);
                  }
                }}
                className={showExpForm ? secondaryBtnClass : primaryBtnClass}
              >
                {showExpForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{showExpForm ? 'Close form' : 'Add entry'}</span>
              </button>
            </div>

            {expStatus.success && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{expStatus.success}</span>
              </div>
            )}
            {expStatus.error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{expStatus.error}</span>
              </div>
            )}

            {showExpForm && (
              <form
                onSubmit={handleSaveExperience}
                className="p-4 rounded-xl bg-[#F5F7FA] dark:bg-[var(--bg)] border border-[var(--border)] space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#16233B] dark:text-[#f4f6fb]">
                    {editingExperienceId ? 'Edit entry' : 'New experience entry'}
                  </h3>
                  {editingExperienceId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingExperienceId(null);
                        setExpForm({ role: '', company: '', period: '', description: '', type: 'Education' });
                        setShowExpForm(false);
                      }}
                      className="text-xs text-[var(--text-muted)] hover:text-[#2B54E8] cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Role / Title</label>
                    <input
                      type="text"
                      required
                      value={expForm.role}
                      onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                      placeholder="e.g. Full-Stack Web Developer"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Company / Institution</label>
                    <input
                      type="text"
                      required
                      value={expForm.company}
                      onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                      placeholder="e.g. ASTU"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Period</label>
                    <input
                      type="text"
                      required
                      value={expForm.period}
                      onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                      placeholder="e.g. 2023 – Present"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Type</label>
                    <select
                      value={expForm.type}
                      onChange={(e) => setExpForm({ ...expForm, type: e.target.value })}
                      className={inputClass}
                    >
                      <option value="Education">Education</option>
                      <option value="Internship">Internship</option>
                      <option value="Freelance">Freelance</option>
                      <option value="Open Source">Open Source</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Description</label>
                  <textarea
                    required
                    rows={3}
                    value={expForm.description}
                    onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
                    placeholder="Describe responsibilities and achievements..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="flex justify-end">
                  <button type="submit" disabled={expStatus.loading} className={primaryBtnClass}>
                    {expStatus.loading
                      ? 'Saving...'
                      : editingExperienceId
                        ? 'Save changes'
                        : 'Add entry'}
                  </button>
                </div>
              </form>
            )}

            <div className="divide-y divide-[var(--border)] border border-[var(--border)] rounded-xl overflow-hidden">
              {experiences.length === 0 ? (
                <p className="p-5 text-xs text-[var(--text-muted)] text-center">
                  No experience entries added yet.
                </p>
              ) : (
                experiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 px-4 py-3.5 bg-white dark:bg-[var(--bg-card)] hover:bg-[#F5F7FA]/60 dark:hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#16233B] dark:text-[#f4f6fb] truncate">
                        {exp.role}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                        {exp.company} · <span className="text-[#2B54E8] dark:text-[#7C96FF] font-medium">{exp.period}</span> · {exp.type}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditExperienceClick(exp)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-white dark:bg-[var(--bg)] text-xs font-semibold text-[var(--text)] hover:border-[#2B54E8]/40 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteExperience(exp.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-500/25 bg-rose-500/5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* 3. Projects */}
          <section id="projects" className={sectionCardClass}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#16233B] dark:text-[#f4f6fb]">
                  Projects
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Image, description, tech tags, and links
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (showProjectForm && !editingProjectId) {
                    setShowProjectForm(false);
                  } else {
                    setEditingProjectId(null);
                    setForm({
                      title: '',
                      slug: '',
                      description: '',
                      tech_stack: '',
                      github_url: '',
                      live_url: '',
                      image_url: '',
                    });
                    setShowProjectForm(true);
                  }
                }}
                className={showProjectForm ? secondaryBtnClass : primaryBtnClass}
              >
                {showProjectForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{showProjectForm ? 'Close form' : 'Add project'}</span>
              </button>
            </div>

            {success && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{success}</span>
              </div>
            )}
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {showProjectForm && (
              <form
                onSubmit={handleSaveProject}
                className="p-4 rounded-xl bg-[#F5F7FA] dark:bg-[var(--bg)] border border-[var(--border)] space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#16233B] dark:text-[#f4f6fb]">
                    {editingProjectId ? 'Edit project' : 'New project'}
                  </h3>
                  {editingProjectId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProjectId(null);
                        setForm({
                          title: '',
                          slug: '',
                          description: '',
                          tech_stack: '',
                          github_url: '',
                          live_url: '',
                          image_url: '',
                        });
                        setShowProjectForm(false);
                      }}
                      className="text-xs text-[var(--text-muted)] hover:text-[#2B54E8] cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Project title</label>
                    <input
                      type="text"
                      required
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="e.g. NexusHub Portal"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Slug</label>
                    <input
                      type="text"
                      required
                      value={form.slug}
                      onChange={(e) => setForm({ ...form, slug: e.target.value })}
                      placeholder="e.g. nexushub-portal"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Description</label>
                  <textarea
                    required
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Brief overview of what the project does..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div>
                  <label className={labelClass}>Tech stack (comma separated)</label>
                  <input
                    type="text"
                    required
                    value={form.tech_stack}
                    onChange={(e) => setForm({ ...form, tech_stack: e.target.value })}
                    placeholder="Next.js, PostgreSQL, Tailwind CSS"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 p-3 rounded-xl border border-[var(--border)] bg-white dark:bg-[var(--bg-card)]">
                  {form.image_url && (
                    <img
                      src={form.image_url}
                      alt="Project preview"
                      className="w-20 h-14 rounded-lg object-cover border border-[var(--border)]"
                    />
                  )}
                  <label className={`${secondaryBtnClass} text-xs py-1.5 px-3`}>
                    <Upload className="w-3.5 h-3.5" />
                    <span>{projectUploading ? 'Uploading...' : 'Upload screenshot'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProjectImageUpload}
                      disabled={projectUploading}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>GitHub URL</label>
                    <input
                      type="url"
                      value={form.github_url}
                      onChange={(e) => setForm({ ...form, github_url: e.target.value })}
                      placeholder="https://github.com/..."
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Live demo URL</label>
                    <input
                      type="url"
                      value={form.live_url}
                      onChange={(e) => setForm({ ...form, live_url: e.target.value })}
                      placeholder="https://..."
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button type="submit" disabled={loading} className={primaryBtnClass}>
                    {loading
                      ? 'Saving...'
                      : editingProjectId
                        ? 'Save changes'
                        : 'Add project'}
                  </button>
                </div>
              </form>
            )}

            <div className="divide-y divide-[var(--border)] border border-[var(--border)] rounded-xl overflow-hidden">
              {projects.length === 0 ? (
                <p className="p-5 text-xs text-[var(--text-muted)] text-center">
                  No projects found in the database.
                </p>
              ) : (
                projects.map((proj) => {
                  const stackLabel = Array.isArray(proj.tech_stack)
                    ? proj.tech_stack.slice(0, 4).join(' · ')
                    : proj.tech_stack || '';
                  return (
                    <div
                      key={proj.id}
                      className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 px-4 py-3.5 bg-white dark:bg-[var(--bg-card)] hover:bg-[#F5F7FA]/60 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0 flex-1">
                        {proj.image_url ? (
                          <img
                            src={proj.image_url}
                            alt={proj.title}
                            className="w-16 h-11 rounded-lg object-cover border border-[var(--border)] shrink-0"
                          />
                        ) : (
                          <div className="w-16 h-11 rounded-lg bg-[#EEF2FF] dark:bg-[#2B54E8]/15 flex items-center justify-center text-[#2B54E8] shrink-0">
                            <FolderKanban className="w-4 h-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-[#16233B] dark:text-[#f4f6fb] truncate">
                            {proj.title}
                          </h4>
                          <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                            {stackLabel || proj.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditProjectClick(proj)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-white dark:bg-[var(--bg)] text-xs font-semibold text-[var(--text)] hover:border-[#2B54E8]/40 cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(proj.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-500/25 bg-rose-500/5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Delete
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          {/* 4. Skills (Real existing SkillControlCenter) */}
          <section id="skills" className="scroll-mt-24">
            <SkillControlCenter
              skills={skills}
              setSkills={setSkills as React.Dispatch<React.SetStateAction<SkillItem[]>>}
              password={password}
              onRefresh={fetchData}
            />
          </section>

          {/* 5. GitHub Activity Info (synced from Profile GitHub URL) */}
          <section id="github" className={sectionCardClass}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#16233B] dark:text-[#f4f6fb]">
                  GitHub activity
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Statistics load automatically from your GitHub profile link
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('profile')}
                className={secondaryBtnClass}
              >
                Edit in Profile
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-[#F5F7FA] dark:bg-[var(--bg)] border border-[var(--border)]">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
                  GitHub username
                </p>
                <p className="text-sm font-bold text-[#16233B] dark:text-[#f4f6fb] mt-1">
                  {githubUsername ? `@${githubUsername}` : 'Not set yet'}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F5F7FA] dark:bg-[var(--bg)] border border-[var(--border)]">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
                  Live feed
                </p>
                <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                  {githubUsername ? 'Connected automatically' : 'Add your GitHub link in Profile'}
                </p>
              </div>
            </div>
          </section>

          {/* 6. Testimonials */}
          <section id="testimonials" className={sectionCardClass}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#16233B] dark:text-[#f4f6fb]">
                  Testimonials
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Recommendations shown publicly on your portfolio
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (showTestimonialForm && !editingTestimonialId) {
                    setShowTestimonialForm(false);
                  } else {
                    setEditingTestimonialId(null);
                    setTestimonialForm({ quote: '', author: '', role: '', avatar: '' });
                    setShowTestimonialForm(true);
                  }
                }}
                className={showTestimonialForm ? secondaryBtnClass : primaryBtnClass}
              >
                {showTestimonialForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{showTestimonialForm ? 'Close form' : 'Add testimonial'}</span>
              </button>
            </div>

            {testimonialStatus.success && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{testimonialStatus.success}</span>
              </div>
            )}
            {testimonialStatus.error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{testimonialStatus.error}</span>
              </div>
            )}

            {showTestimonialForm && (
              <form
                onSubmit={handleSaveTestimonial}
                className="p-4 rounded-xl bg-[#F5F7FA] dark:bg-[var(--bg)] border border-[var(--border)] space-y-4"
              >
                <div>
                  <label className={labelClass}>Recommendation quote</label>
                  <textarea
                    required
                    rows={3}
                    value={testimonialForm.quote}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, quote: e.target.value })}
                    placeholder="Write the recommendation quote..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Author name</label>
                    <input
                      type="text"
                      required
                      value={testimonialForm.author}
                      onChange={(e) =>
                        setTestimonialForm({ ...testimonialForm, author: e.target.value })
                      }
                      placeholder="e.g. Dr. Kebede M."
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Role &amp; title</label>
                    <input
                      type="text"
                      required
                      value={testimonialForm.role}
                      onChange={(e) =>
                        setTestimonialForm({ ...testimonialForm, role: e.target.value })
                      }
                      placeholder="e.g. Senior Full-Stack Developer"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 p-3 rounded-xl border border-[var(--border)] bg-white dark:bg-[var(--bg-card)]">
                  {testimonialForm.avatar && (
                    <img
                      src={testimonialForm.avatar}
                      alt="Avatar preview"
                      className="w-11 h-11 rounded-full object-cover border border-[var(--border)]"
                    />
                  )}
                  <label className={`${secondaryBtnClass} text-xs py-1.5 px-3`}>
                    <Upload className="w-3.5 h-3.5" />
                    <span>{testimonialUploading ? 'Uploading...' : 'Upload photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleTestimonialAvatarUpload}
                      disabled={testimonialUploading}
                      className="sr-only"
                    />
                  </label>
                </div>
                <div className="flex justify-end">
                  <button type="submit" disabled={testimonialStatus.loading} className={primaryBtnClass}>
                    {testimonialStatus.loading
                      ? 'Saving...'
                      : editingTestimonialId
                        ? 'Save changes'
                        : 'Add testimonial'}
                  </button>
                </div>
              </form>
            )}

            <div className="divide-y divide-[var(--border)] border border-[var(--border)] rounded-xl overflow-hidden">
              {testimonials.length === 0 ? (
                <p className="p-5 text-xs text-[var(--text-muted)] text-center">
                  No testimonials added yet.
                </p>
              ) : (
                testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 px-4 py-3.5 bg-white dark:bg-[var(--bg-card)] hover:bg-[#F5F7FA]/60 dark:hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      {t.avatar ? (
                        <img
                          src={t.avatar}
                          alt={t.author}
                          className="w-10 h-10 rounded-full object-cover border border-[var(--border)] shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#2B54E8] text-white flex items-center justify-center font-bold text-sm shrink-0">
                          {t.author.charAt(0)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#16233B] dark:text-[#f4f6fb] truncate">
                          {t.author}
                        </p>
                        <p className="text-xs text-[var(--text-muted)] truncate">{t.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditTestimonialClick(t)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-white dark:bg-[var(--bg)] text-xs font-semibold text-[var(--text)] hover:border-[#2B54E8]/40 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTestimonial(t.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-500/25 bg-rose-500/5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* 7. Contact & Map */}
          <form id="contact" onSubmit={handleUpdateContact} className={sectionCardClass}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#16233B] dark:text-[#f4f6fb]">
                  Contact &amp; map
                </h2>
                <p className="text-xs text-[var(--text-muted)]">Details and availability</p>
              </div>
              <button type="submit" disabled={contactStatus.loading} className={primaryBtnClass}>
                {contactStatus.loading ? 'Saving...' : 'Save'}
              </button>
            </div>

            {contactStatus.success && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{contactStatus.success}</span>
              </div>
            )}
            {contactStatus.error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{contactStatus.error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Email</label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Location</label>
                <input
                  type="text"
                  required
                  value={contactForm.location}
                  onChange={(e) => setContactForm({ ...contactForm, location: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Availability text</label>
                <input
                  type="text"
                  required
                  value={contactForm.availability_status}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, availability_status: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Phone (optional)</label>
                <input
                  type="text"
                  value={contactForm.phone || ''}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          </form>

          {/* 8. Visitor Messages */}
          <section id="messages" className={sectionCardClass}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#16233B] dark:text-[#f4f6fb]">
                  Messages
                </h2>
                <p className="text-xs text-[var(--text-muted)]">Sent from your contact form</p>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#EEF2FF] text-[#2B54E8] dark:bg-[#2B54E8]/15 dark:text-[#9FB4FF]">
                {messages.length} message{messages.length !== 1 ? 's' : ''}
              </span>
            </div>

            {messagesLoading ? (
              <p className="text-xs text-[var(--text-muted)] py-4 text-center">Loading messages...</p>
            ) : messages.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)] py-6 text-center border border-dashed border-[var(--border)] rounded-xl">
                New messages will appear here with reply and delete actions.
              </p>
            ) : (
              <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="rounded-xl bg-[#F5F7FA] dark:bg-[var(--bg)] border border-[var(--border)] p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#16233B] dark:text-[#f4f6fb]">
                          {msg.name}
                        </p>
                        <p className="text-xs text-[var(--text-muted)] font-mono">{msg.email}</p>
                        {msg.created_at && (
                          <p className="text-[11px] text-[var(--text-faint)] mt-0.5">
                            {new Date(msg.created_at).toLocaleString()}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={`mailto:${msg.email}?subject=Re: Portfolio inquiry`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-white dark:bg-[var(--bg-card)] text-xs font-semibold text-[#2B54E8] dark:text-[#7C96FF] hover:border-[#2B54E8]/40"
                        >
                          <Mail className="w-3 h-3" /> Reply
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-500/25 bg-rose-500/5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed pt-2 border-t border-[var(--border)]">
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
