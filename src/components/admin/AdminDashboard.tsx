'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Home,
  FileText,
  BookOpen,
  Image as ImageIcon,
  Tag,
  MapPin,
  Menu as MenuIcon,
  Calendar,
  Mail,
  Settings,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Save,
  Upload,
  CheckCircle2,
  Code,
  Lock,
  Menu,
  X,
} from 'lucide-react';
import HtmlEditor from './HtmlEditor';
import PageFullEditor from './PageFullEditor';
import HomePageEditor from './HomePageEditor';
import type {
  CmsPage,
  PageSeo,
  BlogPost,
  GalleryItem,
  BrandItem,
  LocationItem,
  MenuItem,
  AppointmentItem,
  ContactInquiry,
  SiteSettings,
} from '@/lib/cms/types';

type TabKey =
  | 'overview'
  | 'home'
  | 'pages'
  | 'blog'
  | 'gallery'
  | 'brands'
  | 'locations'
  | 'menus'
  | 'appointments'
  | 'inquiries'
  | 'seo'
  | 'settings';

export default function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [loginEmail, setLoginEmail] = useState('admin@smartopticals.ca');
  const [loginPassword, setLoginPassword] = useState('admin123');
  const [loginError, setLoginError] = useState('');

  const [tab, setTab] = useState<TabKey>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Data state
  const [pages, setPages] = useState<CmsPage[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [brands, setBrands] = useState<BrandItem[]>([]);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [settings, setSettings] = useState<Omit<SiteSettings, 'adminPasswordHash'> | null>(null);

  // Page editor modal state
  const [editingPage, setEditingPage] = useState<Partial<CmsPage> | null>(null);
  const [editingPost, setEditingPost] = useState<Partial<BlogPost> | null>(null);
  const [editingLocation, setEditingLocation] = useState<Partial<LocationItem> | null>(null);

  // Brand quick add state
  const [newBrand, setNewBrand] = useState({
    name: '',
    category: 'Luxury & Designer' as BrandItem['category'],
    tagline: '',
    featured: true,
  });

  // Gallery upload state
  const [galleryFile, setGalleryFile] = useState<File | null>(null);
  const [galleryUrl, setGalleryUrl] = useState('');
  const [galleryTitle, setGalleryTitle] = useState('');
  const [galleryCaption, setGalleryCaption] = useState('');
  const [galleryCategory, setGalleryCategory] = useState<GalleryItem['category']>('Store Interior');

  // Menu JSON editor state
  const [menuJson, setMenuJson] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const loadAll = useCallback(async () => {
    const [pRes, bRes, gRes, brRes, lRes, mRes, aRes, iRes, sRes] = await Promise.all([
      fetch('/api/cms/pages'),
      fetch('/api/cms/blog'),
      fetch('/api/cms/gallery'),
      fetch('/api/cms/brands'),
      fetch('/api/cms/locations'),
      fetch('/api/cms/menus'),
      fetch('/api/cms/appointments'),
      fetch('/api/cms/inquiries'),
      fetch('/api/cms/settings'),
    ]);

    if (pRes.ok) setPages((await pRes.json()).data || []);
    if (bRes.ok) setPosts((await bRes.json()).data || []);
    if (gRes.ok) setGallery((await gRes.json()).data || []);
    if (brRes.ok) setBrands((await brRes.json()).data || []);
    if (lRes.ok) setLocations((await lRes.json()).data || []);
    if (mRes.ok) {
      const mData = (await mRes.json()).data || [];
      setMenus(mData);
      setMenuJson(JSON.stringify(mData, null, 2));
    }
    if (aRes.ok) setAppointments((await aRes.json()).data || []);
    if (iRes.ok) setInquiries((await iRes.json()).data || []);
    if (sRes.ok) setSettings(await sRes.json());
  }, []);

  useEffect(() => {
    fetch('/api/cms/auth')
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        if (d.authenticated) loadAll();
      })
      .catch(() => setAuthenticated(false));
  }, [loadAll]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const res = await fetch('/api/cms/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: loginEmail, password: loginPassword }),
    });
    if (res.ok) {
      setAuthenticated(true);
      loadAll();
    } else {
      const data = await res.json();
      setLoginError(data.error || 'Login failed');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/cms/auth', { method: 'DELETE' });
    setAuthenticated(false);
  };

  // --- CRUD Handlers ---
  const savePage = async () => {
    if (!editingPage) return;
    const isNew = !editingPage.id;
    const res = await fetch(isNew ? '/api/cms/pages' : `/api/cms/pages/${editingPage.id}`, {
      method: isNew ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingPage),
    });
    if (!res.ok) {
      const err = await res.json();
      alert(err.error || 'Failed to save page');
      return;
    }
    setEditingPage(null);
    await loadAll();
    notify(isNew ? 'New page created and published!' : 'Page HTML & metadata updated!');
  };

  const deletePage = async (id: string) => {
    if (!confirm('Delete this page permanently?')) return;
    await fetch(`/api/cms/pages/${id}`, { method: 'DELETE' });
    await loadAll();
    notify('Page deleted.');
  };

  const savePost = async () => {
    if (!editingPost) return;
    const isNew = !editingPost.id;
    const res = await fetch('/api/cms/blog', {
      method: isNew ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingPost),
    });
    if (!res.ok) return alert('Failed to save article');
    setEditingPost(null);
    await loadAll();
    notify(isNew ? 'Blog post published!' : 'Blog post updated!');
  };

  const deletePost = async (id: string) => {
    if (!confirm('Delete this blog post?')) return;
    await fetch(`/api/cms/blog?id=${id}`, { method: 'DELETE' });
    await loadAll();
    notify('Blog post deleted.');
  };

  const addBrand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBrand.name.trim()) return;
    await fetch('/api/cms/brands', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBrand),
    });
    setNewBrand({ name: '', category: 'Luxury & Designer', tagline: '', featured: true });
    await loadAll();
    notify('Brand added!');
  };

  const deleteBrand = async (id: string) => {
    await fetch(`/api/cms/brands?id=${id}`, { method: 'DELETE' });
    await loadAll();
    notify('Brand removed.');
  };

  const addGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (galleryFile) {
      const fd = new FormData();
      fd.append('file', galleryFile);
      fd.append('title', galleryTitle || galleryFile.name);
      fd.append('caption', galleryCaption);
      fd.append('category', galleryCategory);
      await fetch('/api/cms/gallery', { method: 'POST', body: fd });
    } else if (galleryUrl.trim()) {
      await fetch('/api/cms/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: galleryTitle || 'Gallery Photo',
          caption: galleryCaption,
          category: galleryCategory,
          imageUrl: galleryUrl.trim(),
        }),
      });
    } else {
      return alert('Please choose an image file or enter an image URL.');
    }
    setGalleryFile(null);
    setGalleryUrl('');
    setGalleryTitle('');
    setGalleryCaption('');
    await loadAll();
    notify('Photo added to gallery!');
  };

  const deleteGalleryItem = async (id: string) => {
    await fetch(`/api/cms/gallery?id=${id}`, { method: 'DELETE' });
    await loadAll();
    notify('Photo deleted.');
  };

  const saveLocation = async () => {
    if (!editingLocation) return;
    const isNew = !editingLocation.id;
    await fetch('/api/cms/locations', {
      method: isNew ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingLocation),
    });
    setEditingLocation(null);
    await loadAll();
    notify(isNew ? 'Location added to above-footer slider!' : 'Location updated!');
  };

  const deleteLocation = async (id: string) => {
    if (!confirm('Delete this location?')) return;
    await fetch(`/api/cms/locations?id=${id}`, { method: 'DELETE' });
    await loadAll();
    notify('Location deleted.');
  };

  const saveMenus = async () => {
    try {
      const parsed = JSON.parse(menuJson);
      const res = await fetch('/api/cms/menus', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ menus: parsed }),
      });
      if (!res.ok) throw new Error();
      await loadAll();
      notify('Mega Menu & Navigation saved!');
    } catch {
      alert('Invalid JSON format in menu editor.');
    }
  };

  const saveSettings = async () => {
    if (!settings) return;
    const payload = newPassword.trim() ? { ...settings, newPassword: newPassword.trim() } : settings;
    const res = await fetch('/api/cms/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setNewPassword('');
      await loadAll();
      notify('Site settings saved!');
    }
  };

  const updateAppointmentStatus = async (id: string, status: AppointmentItem['status']) => {
    await fetch('/api/cms/appointments', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    await loadAll();
    notify(`Appointment marked ${status}.`);
  };

  const deleteAppointment = async (id: string) => {
    await fetch(`/api/cms/appointments?id=${id}`, { method: 'DELETE' });
    await loadAll();
  };

  const updateInquiryStatus = async (id: string, status: ContactInquiry['status']) => {
    await fetch('/api/cms/inquiries', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    await loadAll();
    notify(`Inquiry marked ${status}.`);
  };

  const deleteInquiry = async (id: string) => {
    await fetch(`/api/cms/inquiries?id=${id}`, { method: 'DELETE' });
    await loadAll();
  };

  // Loading state
  if (authenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-600">
        Loading Smart Opticals CMS...
      </div>
    );
  }

  // Login Screen
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#062842] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6">
          <div className="text-center space-y-2">
            <img
              src="/images/site/logo.png"
              alt="Smart Opticals"
              className="h-12 mx-auto object-contain"
            />
            <h1 className="text-2xl font-extrabold text-[#005A8D]">Headless CMS Admin</h1>
            <p className="text-xs text-slate-500">
              Manage pages, HTML content, mega menu, gallery, brands, locations &amp; bookings.
            </p>
          </div>

          {loginError && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-2.5 rounded-xl">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#005A8D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#005A8D] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#C42382] hover:bg-[#9E1968] text-white font-bold py-3 rounded-xl shadow-md transition inline-flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>Sign In to CMS</span>
            </button>
          </form>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900">
            <strong>Default Owner Credentials:</strong>
            <br />
            Email: <code>admin@smartopticals.ca</code> &nbsp;|&nbsp; Password: <code>admin123</code>
          </div>

          <div className="text-center">
            <Link href="/" className="text-xs font-semibold text-slate-500 hover:text-[#005A8D]">
              &larr; Back to Live Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { key: TabKey; label: string; icon: React.ElementType; count?: number }[] = [
    { key: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'home', label: 'Home Page', icon: Home },
    { key: 'pages', label: 'Pages & HTML', icon: FileText, count: pages.length },
    { key: 'blog', label: 'Blog Posts', icon: BookOpen, count: posts.length },
    { key: 'gallery', label: 'Gallery & Media', icon: ImageIcon, count: gallery.length },
    { key: 'brands', label: 'Eyewear Brands', icon: Tag, count: brands.length },
    { key: 'locations', label: 'Footer Locations', icon: MapPin, count: locations.length },
    { key: 'menus', label: 'Mega Menu', icon: MenuIcon, count: menus.length },
    { key: 'appointments', label: 'Appointments', icon: Calendar, count: appointments.length },
    { key: 'inquiries', label: 'Inquiries', icon: Mail, count: inquiries.length },
    { key: 'seo', label: 'SEO & Head Scripts', icon: Code },
    { key: 'settings', label: 'Settings & API', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2 text-sm font-semibold">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Mobile Admin Top Bar */}
      <div className="lg:hidden bg-[#062842] text-white px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-sm">
        <div>
          <div className="font-extrabold text-sm">Smart Opticals CMS</div>
          <div className="text-[10px] text-[#36B5E5] uppercase tracking-wider font-semibold">
            {navItems.find((n) => n.key === tab)?.label || 'Admin'}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
          aria-label="Toggle Admin Menu"
        >
          {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar (Desktop fixed + Mobile Drawer) */}
      <aside
        className={`${
          mobileNavOpen ? 'flex fixed inset-0 top-[56px] z-40 w-full sm:w-72' : 'hidden'
        } lg:flex lg:static lg:w-64 bg-[#062842] text-slate-200 flex-col shrink-0`}
      >
        <div className="hidden lg:flex p-5 border-b border-slate-800 items-center justify-between">
          <div>
            <div className="font-extrabold text-white text-base">Smart Opticals</div>
            <div className="text-[11px] text-[#36B5E5] font-semibold uppercase tracking-wider">
              Headless CMS Admin
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setTab(item.key);
                  setMobileNavOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  active
                    ? 'bg-[#C42382] text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </span>
                {item.count !== undefined && (
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full ${
                      active ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold py-2.5 rounded-xl transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-white text-xs font-semibold py-2 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto lg:max-h-screen min-w-0">
        {/* OVERVIEW TAB */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">CMS Dashboard Overview</h1>
              <p className="text-sm text-slate-500">
                Full control over Smart Opticals pages, HTML content, media gallery, brands, mega
                menu, and bookings.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'CMS Pages', value: pages.length, target: 'pages' as TabKey },
                { label: 'Eyewear Brands', value: brands.length, target: 'brands' as TabKey },
                { label: 'Gallery Photos', value: gallery.length, target: 'gallery' as TabKey },
                { label: 'Appointments', value: appointments.length, target: 'appointments' as TabKey },
              ].map((stat) => (
                <button
                  key={stat.label}
                  type="button"
                  onClick={() => setTab(stat.target)}
                  className="bg-white p-5 rounded-2xl border border-slate-200 text-left hover:border-[#C42382] hover:shadow-md transition"
                >
                  <div className="text-3xl font-extrabold text-[#005A8D]">{stat.value}</div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">
                    {stat.label}
                  </div>
                </button>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Code className="w-4 h-4 text-[#C42382]" />
                Headless CMS REST API Endpoints
              </h2>
              <p className="text-xs text-slate-500 mb-4">
                Every content collection is served as clean JSON for headless integrations, mobile
                apps, or custom frontends:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs font-mono">
                {[
                  'GET / POST  /api/cms/pages',
                  'GET / PUT / DELETE  /api/cms/pages/[id]',
                  'GET / PUT  /api/cms/menus',
                  'GET / POST / PUT / DELETE  /api/cms/brands',
                  'GET / POST / PUT / DELETE  /api/cms/gallery',
                  'GET / POST / PUT / DELETE  /api/cms/blog',
                  'GET / POST / PUT / DELETE  /api/cms/locations',
                  'GET / PUT  /api/cms/settings',
                ].map((ep) => (
                  <div key={ep} className="bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-lg text-slate-700">
                    {ep}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* HOME PAGE CONTENT EDITOR TAB */}
        {tab === 'home' && settings && (
          <HomePageEditor
            settings={settings}
            onChange={setSettings}
            onSave={saveSettings}
          />
        )}

        {/* PAGES & HTML MANAGER TAB */}
        {tab === 'pages' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Pages &amp; HTML Content</h1>
                <p className="text-sm text-slate-500">
                  Add new pages with custom URLs, edit HTML content with live preview, or delete pages.
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setTab('home')}
                  className="inline-flex items-center gap-2 bg-[#005A8D] hover:bg-[#062842] text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-sm"
                >
                  <Home className="w-4 h-4" />
                  <span>Edit Home Page</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setEditingPage({
                    title: '',
                    slug: '',
                    subtitle: '',
                    category: 'custom',
                    heroImage: '/images/site/eye-clinic.jpg',
                    htmlContent: '<h2>New Page Heading</h2>\n<p>Add your custom HTML content here...</p>',
                    metaTitle: '',
                    metaDescription: '',
                    status: 'published',
                  })
                }
                className="inline-flex items-center gap-2 bg-[#C42382] hover:bg-[#9E1968] text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Page</span>
              </button>
              </div>
            </div>

            {editingPage ? (
              <PageFullEditor
                page={editingPage}
                defaultFaqs={settings?.faqs || []}
                clinicAddress={locations[0]?.address || settings?.address || ''}
                onChange={setEditingPage}
                onSave={savePage}
                onCancel={() => setEditingPage(null)}
                onDelete={(id) => {
                  deletePage(id);
                  setEditingPage(null);
                }}
              />
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
                <table className="w-full text-sm min-w-[640px]">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-3.5 text-left">Title &amp; Slug</th>
                      <th className="px-5 py-3.5 text-left">Category</th>
                      <th className="px-5 py-3.5 text-left">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pages.map((pg) => (
                      <tr key={pg.id} className="hover:bg-slate-50">
                        <td className="px-5 py-3.5">
                          <div className="font-bold text-slate-900">{pg.title}</div>
                          <div className="text-xs font-mono text-slate-500">/{pg.slug}</div>
                        </td>
                        <td className="px-5 py-3.5 capitalize text-slate-600">
                          {pg.category.replace('-', ' ')}
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                              pg.status === 'published'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {pg.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right space-x-2">
                          <Link
                            href={`/${pg.slug}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#005A8D] px-2 py-1"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            View
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              const { id: _oldId, createdAt: _c, updatedAt: _u, ...rest } = pg;
                              void _oldId;
                              void _c;
                              void _u;
                              setEditingPage({
                                ...rest,
                                title: `${pg.title} (Copy)`,
                                slug: `${pg.slug}-copy`,
                                status: 'draft',
                              });
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 px-3 py-1.5 rounded-lg"
                          >
                            Duplicate
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingPage(pg)}
                            className="inline-flex items-center gap-1 text-xs font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1.5 rounded-lg"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            Edit Full Page
                          </button>
                          <button
                            type="button"
                            onClick={() => deletePage(pg.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold bg-red-50 text-red-700 hover:bg-red-100 px-3 py-1.5 rounded-lg"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* BLOG MANAGER TAB */}
        {tab === 'blog' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-extrabold text-slate-900">Blog Articles</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingPost({
                    title: '',
                    slug: '',
                    excerpt: '',
                    category: 'Eye Health',
                    author: 'Smart Opticals Team',
                    coverImage: '/images/site/eye-clinic.jpg',
                    status: 'published',
                    htmlContent: '<p>Write your article HTML here...</p>',
                  })
                }
                className="inline-flex items-center gap-2 bg-[#C42382] text-white font-bold text-sm px-5 py-2.5 rounded-xl"
              >
                <Plus className="w-4 h-4" /> New Blog Post
              </button>
            </div>

            {editingPost ? (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                <div className="xl:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                        Article Title
                      </label>
                      <input
                        placeholder="Article Title"
                        value={editingPost.title || ''}
                        onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                        URL Slug
                      </label>
                      <input
                        placeholder="Slug (e.g. eye-care-tips)"
                        value={editingPost.slug || ''}
                        onChange={(e) => setEditingPost({ ...editingPost, slug: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                        Category
                      </label>
                      <input
                        placeholder="Category"
                        value={editingPost.category || ''}
                        onChange={(e) =>
                          setEditingPost({ ...editingPost, category: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                        Author
                      </label>
                      <input
                        placeholder="Author"
                        value={editingPost.author || ''}
                        onChange={(e) =>
                          setEditingPost({ ...editingPost, author: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                        Cover Image URL
                      </label>
                      <input
                        placeholder="Cover Image URL"
                        value={editingPost.coverImage || ''}
                        onChange={(e) =>
                          setEditingPost({ ...editingPost, coverImage: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                        Cover Image Alt Tag
                      </label>
                      <input
                        placeholder="Alt text for cover image"
                        value={editingPost.seo?.heroImageAlt || ''}
                        onChange={(e) =>
                          setEditingPost({
                            ...editingPost,
                            seo: { ...(editingPost.seo || {}), heroImageAlt: e.target.value },
                          })
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                        Short Excerpt
                      </label>
                      <input
                        placeholder="Short Excerpt"
                        value={editingPost.excerpt || ''}
                        onChange={(e) =>
                          setEditingPost({ ...editingPost, excerpt: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                      />
                    </div>
                  </div>
                  <HtmlEditor
                    value={editingPost.htmlContent || ''}
                    onChange={(html) => setEditingPost({ ...editingPost, htmlContent: html })}
                  />
                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingPost(null)}
                      className="px-4 py-2 rounded-xl border text-sm font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={savePost}
                      className="inline-flex items-center gap-1.5 bg-[#005A8D] text-white font-bold px-6 py-2 rounded-xl text-sm"
                    >
                      <Save className="w-4 h-4" /> Save Article
                    </button>
                  </div>
                </div>

                {/* Right Column: Blog On-Page SEO, Alt Tags & Scripts */}
                <aside className="xl:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5 shadow-2xs">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-2">
                    Blog On-Page SEO &amp; Scripts
                  </h3>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Status</label>
                      <select
                        value={editingPost.status || 'published'}
                        onChange={(e) =>
                          setEditingPost({
                            ...editingPost,
                            status: e.target.value as 'published' | 'draft',
                          })
                        }
                        className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs bg-white"
                      >
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Publish Date
                      </label>
                      <input
                        type="date"
                        value={editingPost.publishedAt || ''}
                        onChange={(e) =>
                          setEditingPost({ ...editingPost, publishedAt: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-bold text-slate-600">Meta Title</label>
                      <span className="text-[10px] font-mono text-slate-400">
                        {(editingPost.metaTitle || '').length}/60
                      </span>
                    </div>
                    <input
                      value={editingPost.metaTitle || ''}
                      onChange={(e) =>
                        setEditingPost({ ...editingPost, metaTitle: e.target.value })
                      }
                      placeholder={`${editingPost.title || 'Article'} | Smart Opticals`}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-bold text-slate-600">Meta Description</label>
                      <span className="text-[10px] font-mono text-slate-400">
                        {(editingPost.metaDescription || '').length}/160
                      </span>
                    </div>
                    <textarea
                      rows={2}
                      value={editingPost.metaDescription || ''}
                      onChange={(e) =>
                        setEditingPost({ ...editingPost, metaDescription: e.target.value })
                      }
                      placeholder="120–160 char summary for Google search..."
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Focus / Meta Keywords
                    </label>
                    <input
                      value={editingPost.seo?.metaKeywords || ''}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          seo: { ...(editingPost.seo || {}), metaKeywords: e.target.value },
                        })
                      }
                      placeholder="eye care, mississauga optometrist"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Robots</label>
                      <select
                        value={editingPost.seo?.robots || 'index, follow'}
                        onChange={(e) =>
                          setEditingPost({
                            ...editingPost,
                            seo: {
                              ...(editingPost.seo || {}),
                              robots: e.target.value as PageSeo['robots'],
                            },
                          })
                        }
                        className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs bg-white"
                      >
                        <option value="index, follow">index, follow</option>
                        <option value="noindex, follow">noindex, follow</option>
                        <option value="index, nofollow">index, nofollow</option>
                        <option value="noindex, nofollow">noindex, nofollow</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Canonical URL
                      </label>
                      <input
                        value={editingPost.seo?.canonicalUrl || ''}
                        onChange={(e) =>
                          setEditingPost({
                            ...editingPost,
                            seo: { ...(editingPost.seo || {}), canonicalUrl: e.target.value },
                          })
                        }
                        placeholder="https://..."
                        className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <div className="text-[11px] font-bold uppercase text-slate-500">
                      Open Graph (Social Share)
                    </div>
                    <input
                      value={editingPost.seo?.ogTitle || ''}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          seo: { ...(editingPost.seo || {}), ogTitle: e.target.value },
                        })
                      }
                      placeholder="OG Title"
                      className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs"
                    />
                    <input
                      value={editingPost.seo?.ogDescription || ''}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          seo: { ...(editingPost.seo || {}), ogDescription: e.target.value },
                        })
                      }
                      placeholder="OG Description"
                      className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs"
                    />
                    <input
                      value={editingPost.seo?.ogImage || ''}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          seo: { ...(editingPost.seo || {}), ogImage: e.target.value },
                        })
                      }
                      placeholder="OG Image URL"
                      className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-mono"
                    />
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-bold uppercase text-slate-500">
                        Custom Scripts / JSON-LD
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          const schema = `<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BlogPosting",\n  "headline": "${(editingPost.title || '').replace(/"/g, '')}",\n  "datePublished": "${editingPost.publishedAt || ''}",\n  "author": { "@type": "Organization", "name": "${(editingPost.author || 'Smart Opticals').replace(/"/g, '')}" }\n}\n</script>`;
                          setEditingPost({
                            ...editingPost,
                            seo: {
                              ...(editingPost.seo || {}),
                              customHeadScripts: editingPost.seo?.customHeadScripts?.trim()
                                ? `${editingPost.seo.customHeadScripts.trim()}\n\n${schema}`
                                : schema,
                            },
                          });
                        }}
                        className="text-[11px] font-bold text-[#005A8D] hover:underline"
                      >
                        + Insert BlogPosting JSON-LD
                      </button>
                    </div>
                    <textarea
                      rows={4}
                      spellCheck={false}
                      value={editingPost.seo?.customHeadScripts || ''}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          seo: { ...(editingPost.seo || {}), customHeadScripts: e.target.value },
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 bg-slate-950 text-emerald-300 font-mono text-[11px] p-2.5"
                      placeholder='<script type="application/ld+json">...</script>'
                    />
                  </div>

                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 space-y-1">
                    <div className="text-[10px] font-bold uppercase text-slate-400">
                      Google Snippet Preview
                    </div>
                    <div className="text-xs text-emerald-700 truncate">
                      smartopticals.ca/blog/{editingPost.slug || 'article'}
                    </div>
                    <div className="text-sm font-bold text-blue-700 truncate">
                      {editingPost.metaTitle || `${editingPost.title || 'Article'} | Smart Opticals Blog`}
                    </div>
                    <div className="text-xs text-slate-600 line-clamp-2">
                      {editingPost.metaDescription || editingPost.excerpt || 'Article excerpt preview...'}
                    </div>
                  </div>
                </aside>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white rounded-2xl border border-slate-200 p-4 flex gap-4 items-center"
                  >
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-24 h-20 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-slate-900 truncate">{post.title}</div>
                      <div className="text-xs text-slate-500">
                        {post.category} • {post.publishedAt}
                      </div>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingPost(post)}
                          className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-lg"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deletePost(post.id)}
                          className="text-xs font-bold text-red-700 bg-red-50 px-3 py-1 rounded-lg"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* GALLERY & MEDIA TAB */}
        {tab === 'gallery' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-extrabold text-slate-900">Gallery &amp; Media Library</h1>

            <form
              onSubmit={addGalleryItem}
              className="bg-white rounded-2xl border border-slate-200 p-6 grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <input
                type="text"
                placeholder="Photo Title"
                value={galleryTitle}
                onChange={(e) => setGalleryTitle(e.target.value)}
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Caption"
                value={galleryCaption}
                onChange={(e) => setGalleryCaption(e.target.value)}
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
              <select
                value={galleryCategory}
                onChange={(e) => setGalleryCategory(e.target.value as GalleryItem['category'])}
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
              >
                <option value="Store Interior">Store Interior</option>
                <option value="Designer Frames">Designer Frames</option>
                <option value="Sunglasses">Sunglasses</option>
                <option value="Eye Exam Suite">Eye Exam Suite</option>
              </select>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setGalleryFile(e.target.files?.[0] || null)}
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Or paste Image URL (https://...)"
                value={galleryUrl}
                onChange={(e) => setGalleryUrl(e.target.value)}
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#C42382] text-white font-bold text-sm rounded-xl px-4 py-2.5"
              >
                <Upload className="w-4 h-4" />
                Upload / Add Photo
              </button>
            </form>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {gallery.map((g) => (
                <div
                  key={g.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm"
                >
                  <img src={g.imageUrl} alt={g.title} className="w-full h-36 object-cover" />
                  <div className="p-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">{g.title}</div>
                      <div className="text-[11px] text-slate-500">{g.category}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteGalleryItem(g.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                      title="Delete photo"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BRANDS TAB */}
        {tab === 'brands' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-extrabold text-slate-900">Eyewear Brands ({brands.length})</h1>

            <form
              onSubmit={addBrand}
              className="bg-white rounded-2xl border border-slate-200 p-5 grid grid-cols-1 md:grid-cols-4 gap-3"
            >
              <input
                required
                placeholder="Brand Name (e.g. Celine)"
                value={newBrand.name}
                onChange={(e) => setNewBrand({ ...newBrand, name: e.target.value })}
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
              <select
                value={newBrand.category}
                onChange={(e) =>
                  setNewBrand({ ...newBrand, category: e.target.value as BrandItem['category'] })
                }
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
              >
                <option value="Luxury & Designer">Luxury &amp; Designer</option>
                <option value="Performance & Lifestyle">Performance &amp; Lifestyle</option>
                <option value="Kids & Youth">Kids &amp; Youth</option>
              </select>
              <input
                placeholder="Short Tagline"
                value={newBrand.tagline}
                onChange={(e) => setNewBrand({ ...newBrand, tagline: e.target.value })}
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="bg-[#C42382] text-white font-bold text-sm rounded-xl px-4 py-2.5 inline-flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Brand
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {brands.map((b) => (
                <div
                  key={b.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between"
                >
                  <div>
                    <div className="font-bold text-slate-900">{b.name}</div>
                    <div className="text-xs text-slate-500">
                      {b.category} — {b.tagline}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteBrand(b.id)}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LOCATIONS TAB (Above-Footer Showcase) */}
        {tab === 'locations' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">
                  Above-Footer Clinic Locations
                </h1>
                <p className="text-sm text-slate-500">
                  Manage the Google Map &amp; store info slider displayed above the footer.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingLocation({
                    name: '',
                    phone: '',
                    fax: '',
                    email: 'info@smartopticals.ca',
                    address: '',
                    weekdayHours: 'Mon to Fri - 12:00 pm to 7:00 pm',
                    weekendHours: 'Sat to Sun - 10:00 am to 5:00 pm',
                    rating: '5.0',
                    reviewCount: '250+',
                    ctaLabel: 'Book an Appointment',
                    ctaHref: '/book-appointment',
                  })
                }
                className="bg-[#C42382] text-white font-bold text-sm px-5 py-2.5 rounded-xl inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add Location
              </button>
            </div>

            {editingLocation ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Location Name"
                  value={editingLocation.name || ''}
                  onChange={(e) => setEditingLocation({ ...editingLocation, name: e.target.value })}
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Address"
                  value={editingLocation.address || ''}
                  onChange={(e) =>
                    setEditingLocation({ ...editingLocation, address: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Phone"
                  value={editingLocation.phone || ''}
                  onChange={(e) => setEditingLocation({ ...editingLocation, phone: e.target.value })}
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Fax"
                  value={editingLocation.fax || ''}
                  onChange={(e) => setEditingLocation({ ...editingLocation, fax: e.target.value })}
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Email"
                  value={editingLocation.email || ''}
                  onChange={(e) => setEditingLocation({ ...editingLocation, email: e.target.value })}
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Weekday Hours"
                  value={editingLocation.weekdayHours || ''}
                  onChange={(e) =>
                    setEditingLocation({ ...editingLocation, weekdayHours: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Weekend Hours"
                  value={editingLocation.weekendHours || ''}
                  onChange={(e) =>
                    setEditingLocation({ ...editingLocation, weekendHours: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Google Maps Embed URL"
                  value={editingLocation.mapEmbedUrl || ''}
                  onChange={(e) =>
                    setEditingLocation({ ...editingLocation, mapEmbedUrl: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                />
                <div className="md:col-span-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingLocation(null)}
                    className="px-4 py-2 border rounded-xl text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={saveLocation}
                    className="bg-[#005A8D] text-white font-bold px-6 py-2 rounded-xl text-sm"
                  >
                    Save Location
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {locations.map((loc) => (
                  <div
                    key={loc.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-bold text-lg text-[#005A8D]">{loc.name}</div>
                      <div className="text-sm text-slate-600">{loc.address}</div>
                      <div className="text-xs text-slate-500 mt-1">
                        Phone: {loc.phone} • {loc.weekdayHours} • {loc.weekendHours}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingLocation(loc)}
                        className="text-xs font-bold bg-blue-50 text-blue-700 px-3.5 py-2 rounded-lg"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteLocation(loc.id)}
                        className="text-xs font-bold bg-red-50 text-red-700 px-3.5 py-2 rounded-lg"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* MEGA MENU TAB */}
        {tab === 'menus' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Mega Menu &amp; Navigation</h1>
                <p className="text-sm text-slate-500">
                  Edit menu items, mega-menu columns, links, headers, and CTA button in JSON.
                </p>
              </div>
              <button
                type="button"
                onClick={saveMenus}
                className="inline-flex items-center gap-2 bg-[#005A8D] text-white font-bold text-sm px-6 py-2.5 rounded-xl"
              >
                <Save className="w-4 h-4" /> Save Navigation
              </button>
            </div>
            <textarea
              value={menuJson}
              onChange={(e) => setMenuJson(e.target.value)}
              rows={22}
              className="w-full font-mono text-xs bg-white border border-slate-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
            />
          </div>
        )}

        {/* APPOINTMENTS TAB */}
        {tab === 'appointments' && (
          <div className="space-y-4">
            <h1 className="text-2xl font-extrabold text-slate-900">Appointment Requests</h1>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3 text-left">Patient</th>
                    <th className="px-4 py-3 text-left">Service</th>
                    <th className="px-4 py-3 text-left">Date &amp; Time</th>
                    <th className="px-4 py-3 text-left">Insurance</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {appointments.map((apt) => (
                    <tr key={apt.id}>
                      <td className="px-4 py-3">
                        <div className="font-bold">{apt.fullName}</div>
                        <div className="text-xs text-slate-500">
                          {apt.phone} {apt.email && `• ${apt.email}`}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div>{apt.service}</div>
                        {apt.notes && (
                          <div className="text-xs text-slate-500 mt-1 max-w-xs whitespace-pre-wrap">
                            &ldquo;{apt.notes}&rdquo;
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs">
                        {apt.preferredDate || 'Flexible'} {apt.preferredTime}
                      </td>
                      <td className="px-4 py-3 text-xs">{apt.insuranceProvider || '—'}</td>
                      <td className="px-4 py-3">
                        <select
                          value={apt.status}
                          onChange={(e) =>
                            updateAppointmentStatus(
                              apt.id,
                              e.target.value as AppointmentItem['status']
                            )
                          }
                          className="text-xs font-bold border rounded-lg px-2 py-1 bg-white"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => deleteAppointment(apt.id)}
                          className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* INQUIRIES TAB */}
        {tab === 'inquiries' && (
          <div className="space-y-4">
            <h1 className="text-2xl font-extrabold text-slate-900">Contact Inquiries</h1>
            <div className="space-y-3">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap justify-between gap-4"
                >
                  <div className="space-y-1 max-w-2xl">
                    <div className="font-bold text-slate-900">
                      {inq.subject} — <span className="text-[#005A8D]">{inq.name}</span>
                    </div>
                    <div className="text-xs text-slate-500">
                      {inq.email} {inq.phone && `• ${inq.phone}`}
                    </div>
                    <p className="text-sm text-slate-700 pt-1">{inq.message}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        updateInquiryStatus(inq.id, e.target.value as ContactInquiry['status'])
                      }
                      className="text-xs font-bold border rounded-lg px-2.5 py-1.5 bg-white"
                    >
                      <option value="new">New</option>
                      <option value="replied">Replied</option>
                      <option value="archived">Archived</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => deleteInquiry(inq.id)}
                      className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SEO & HEAD SCRIPTS TAB */}
        {tab === 'seo' && settings && (
          <div className="space-y-6 max-w-4xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">
                  SEO &amp; &lt;head&gt; Scripts
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Inject Google Analytics (GA4), Google Tag Manager, Search Console verification
                  meta tags, Meta Pixel, or JSON-LD structured data directly into{' '}
                  <code className="bg-slate-200 px-1.5 py-0.5 rounded text-xs">&lt;head&gt;</code>{' '}
                  on every page.
                </p>
              </div>
              <button
                type="button"
                onClick={saveSettings}
                className="inline-flex items-center gap-2 bg-[#005A8D] hover:bg-[#00456E] text-white font-bold text-sm px-6 py-2.5 rounded-xl shadow-sm transition"
              >
                <Save className="w-4 h-4" /> Save Head Scripts
              </button>
            </div>

            {/* Quick-Insert SEO Templates */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Quick-Insert SEO &amp; Analytics Snippets
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  {
                    label: '+ Google Analytics (GA4)',
                    snippet: `<!-- Google tag (gtag.js) -->\n<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>\n<script>\n  window.dataLayer = window.dataLayer || [];\n  function gtag(){dataLayer.push(arguments);}\n  gtag('js', new Date());\n  gtag('config', 'G-XXXXXXXXXX');\n</script>`,
                  },
                  {
                    label: '+ Search Console Meta',
                    snippet: `<meta name="google-site-verification" content="YOUR_VERIFICATION_CODE" />`,
                  },
                  {
                    label: '+ Google Tag Manager',
                    snippet: `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>`,
                  },
                  {
                    label: '+ Optician JSON-LD Schema',
                    snippet: `<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Optician",\n  "name": "Smart Opticals",\n  "telephone": "(905) 821-2444",\n  "address": {\n    "@type": "PostalAddress",\n    "streetAddress": "2275 Britannia Road West, Unit #7",\n    "addressLocality": "Mississauga",\n    "addressRegion": "ON",\n    "postalCode": "L5M 2G6",\n    "addressCountry": "CA"\n  }\n}\n</script>`,
                  },
                ].map((tpl) => (
                  <button
                    key={tpl.label}
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        seoHeadScripts: settings.seoHeadScripts?.trim()
                          ? `${settings.seoHeadScripts.trim()}\n\n${tpl.snippet}`
                          : tpl.snippet,
                      })
                    }
                    className="text-xs font-semibold bg-[#F4F9FD] hover:bg-[#DCEEFB] text-[#163A63] border border-[#DCEEFB] px-3.5 py-2 rounded-xl transition"
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Raw <head> Code Editor */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-slate-900">
                  Custom &lt;head&gt; HTML / Script Tags
                </label>
                <span className="text-xs text-slate-500">
                  Supports &lt;script&gt;, &lt;meta&gt;, &lt;link&gt;, and JSON-LD
                </span>
              </div>
              <textarea
                rows={14}
                spellCheck={false}
                placeholder={`Paste your <script>, <meta>, or <link> tags here...\n\nExample:\n<meta name="google-site-verification" content="..." />\n<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>`}
                value={settings.seoHeadScripts || ''}
                onChange={(e) => setSettings({ ...settings, seoHeadScripts: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-slate-950 text-emerald-300 font-mono text-xs leading-relaxed p-4 focus:border-[#005A8D] focus:outline-none"
              />
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  Changes take effect immediately across all public pages after clicking{' '}
                  <strong>Save Head Scripts</strong>.
                </span>
                {settings.seoHeadScripts?.trim() && (
                  <button
                    type="button"
                    onClick={() => setSettings({ ...settings, seoHeadScripts: '' })}
                    className="text-red-600 hover:underline font-semibold"
                  >
                    Clear all scripts
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS & HOME HTML TAB */}
        {tab === 'settings' && settings && (
          <div className="space-y-6 max-w-4xl">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-extrabold text-slate-900">Site Settings &amp; Home HTML</h1>
              <button
                type="button"
                onClick={saveSettings}
                className="inline-flex items-center gap-2 bg-[#005A8D] text-white font-bold text-sm px-6 py-2.5 rounded-xl"
              >
                <Save className="w-4 h-4" /> Save Settings
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Site Name
                </label>
                <input
                  value={settings.siteName}
                  onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Phone Number
                </label>
                <input
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Contact Email
                </label>
                <input
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Logo URL
                </label>
                <input
                  value={settings.logoUrl}
                  onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Top Promo Announcement Bar
                </label>
                <input
                  value={settings.promoBannerText}
                  onChange={(e) => setSettings({ ...settings, promoBannerText: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Change Admin Password (leave blank to keep current)
                </label>
                <input
                  type="password"
                  placeholder="New password (min 6 chars)"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
              <h2 className="font-bold text-slate-900">
                Custom HTML Section on Home Page (Optional)
              </h2>
              <p className="text-xs text-slate-500">
                Add promotional banners, announcements, or custom HTML blocks directly onto the Home
                page.
              </p>
              <HtmlEditor
                value={settings.homeCustomHtml || ''}
                onChange={(html) => setSettings({ ...settings, homeCustomHtml: html })}
                minHeight="180px"
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
