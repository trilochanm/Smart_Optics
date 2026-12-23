'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Upload,
  Search,
  Copy,
  Check,
  Trash2,
  Film,
  Image as ImageIcon,
  ExternalLink,
  X,
  Code2,
  Save,
  FolderOpen,
} from 'lucide-react';
import type { GalleryItem } from '@/lib/cms/types';

interface ServerAsset {
  url: string;
  name: string;
  folder: string;
  mediaType: 'image' | 'video';
}

interface MediaLibraryTabProps {
  gallery: GalleryItem[];
  onRefresh: () => Promise<void> | void;
  notify: (msg: string) => void;
}

const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i;

function isVideoItem(url: string, mediaType?: 'image' | 'video'): boolean {
  return mediaType === 'video' || VIDEO_EXT_RE.test(url);
}

export default function MediaLibraryTab({ gallery, onRefresh, notify }: MediaLibraryTabProps) {
  const [viewMode, setViewMode] = useState<'gallery' | 'server'>('gallery');
  const [mediaFilter, setMediaFilter] = useState<'all' | 'image' | 'video'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Upload form
  const [file, setFile] = useState<File | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const [title, setTitle] = useState('');
  const [altText, setAltText] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState<GalleryItem['category']>('Store Interior');
  const [uploading, setUploading] = useState(false);

  // Server files browser
  const [serverFiles, setServerFiles] = useState<ServerAsset[]>([]);
  const [loadingServer, setLoadingServer] = useState(false);

  // Selected item modal (GalleryItem or ServerAsset)
  const [selectedGallery, setSelectedGallery] = useState<GalleryItem | null>(null);
  const [selectedServer, setSelectedServer] = useState<ServerAsset | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Edit metadata state for selectedGallery
  const [editTitle, setEditTitle] = useState('');
  const [editAlt, setEditAlt] = useState('');
  const [editCaption, setEditCaption] = useState('');
  const [editCategory, setEditCategory] = useState<GalleryItem['category']>('Store Interior');
  const [savingEdit, setSavingEdit] = useState(false);

  useEffect(() => {
    if (viewMode === 'server' && serverFiles.length === 0) {
      setLoadingServer(true);
      fetch('/api/cms/gallery?includeServer=1')
        .then((r) => r.json())
        .then((d) => setServerFiles(d.serverFiles || []))
        .finally(() => setLoadingServer(false));
    }
  }, [viewMode, serverFiles.length]);

  const openGalleryModal = (item: GalleryItem) => {
    setSelectedServer(null);
    setSelectedGallery(item);
    setEditTitle(item.title);
    setEditAlt(item.altText || item.title);
    setEditCaption(item.caption || '');
    setEditCategory(item.category);
  };

  const openServerModal = (asset: ServerAsset) => {
    setSelectedGallery(null);
    setSelectedServer(asset);
  };

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      notify(`Copied: ${text}`);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      notify('Copy failed — please select and copy manually.');
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file && !urlInput.trim()) {
      notify('Select an image/video file or paste a media URL.');
      return;
    }
    setUploading(true);
    try {
      if (file) {
        const fd = new FormData();
        fd.append('file', file);
        fd.append('title', title || file.name);
        fd.append('altText', altText || title || file.name);
        fd.append('caption', caption);
        fd.append('category', category);
        await fetch('/api/cms/gallery', { method: 'POST', body: fd });
      } else {
        await fetch('/api/cms/gallery', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: title || 'Media Asset',
            altText: altText || title || 'Media Asset',
            caption,
            category,
            imageUrl: urlInput.trim(),
          }),
        });
      }
      setFile(null);
      setUrlInput('');
      setTitle('');
      setAltText('');
      setCaption('');
      await onRefresh();
      if (viewMode === 'server') {
        const res = await fetch('/api/cms/gallery?includeServer=1');
        if (res.ok) setServerFiles((await res.json()).serverFiles || []);
      }
      notify('Media added to library!');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveMetadata = async () => {
    if (!selectedGallery) return;
    setSavingEdit(true);
    try {
      const res = await fetch('/api/cms/gallery', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedGallery.id,
          title: editTitle,
          altText: editAlt,
          caption: editCaption,
          category: editCategory,
        }),
      });
      if (res.ok) {
        const updated = (await res.json()) as GalleryItem;
        setSelectedGallery(updated);
        await onRefresh();
        notify('Media details updated!');
      }
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/cms/gallery?id=${id}`, { method: 'DELETE' });
    if (selectedGallery?.id === id) setSelectedGallery(null);
    await onRefresh();
    notify('Media item deleted.');
  };

  const filteredGallery = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return gallery.filter((g) => {
      const isVid = isVideoItem(g.imageUrl, g.mediaType);
      if (mediaFilter === 'image' && isVid) return false;
      if (mediaFilter === 'video' && !isVid) return false;
      if (categoryFilter !== 'All' && g.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        (g.caption || '').toLowerCase().includes(q) ||
        (g.altText || '').toLowerCase().includes(q) ||
        g.imageUrl.toLowerCase().includes(q)
      );
    });
  }, [gallery, mediaFilter, categoryFilter, searchQuery]);

  const filteredServer = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return serverFiles.filter((f) => {
      if (mediaFilter === 'image' && f.mediaType !== 'image') return false;
      if (mediaFilter === 'video' && f.mediaType !== 'video') return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.url.toLowerCase().includes(q) ||
        f.folder.toLowerCase().includes(q)
      );
    });
  }, [serverFiles, mediaFilter, searchQuery]);

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.smartopticals.ca';
  const activeUrl = selectedGallery?.imageUrl || selectedServer?.url || '';
  const activeIsVideo = selectedGallery
    ? isVideoItem(selectedGallery.imageUrl, selectedGallery.mediaType)
    : selectedServer?.mediaType === 'video';
  const activeAlt = selectedGallery?.altText || selectedGallery?.title || selectedServer?.name || '';
  const activeFullUrl = activeUrl.startsWith('http') ? activeUrl : `${origin}${activeUrl}`;
  const activeHtmlSnippet = activeIsVideo
    ? `<video src="${activeUrl}" controls class="w-full rounded-2xl"></video>`
    : `<img src="${activeUrl}" alt="${activeAlt}" class="w-full rounded-2xl" />`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Gallery &amp; Media Library</h1>
          <p className="text-sm text-slate-500">
            Upload images &amp; videos, click any file to inspect, edit alt text, or copy its URL &amp; HTML snippet.
          </p>
        </div>

        <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setViewMode('gallery')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'gallery' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Gallery Library ({gallery.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode('server')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'server' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            <FolderOpen className="w-3.5 h-3.5" />
            All Server Files
          </button>
        </div>
      </div>

      {/* Upload Form (Images + Videos) */}
      <form
        onSubmit={handleUpload}
        className="bg-white rounded-2xl border border-slate-200 p-6 grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <input
          type="text"
          placeholder="Media Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />
        <input
          type="text"
          placeholder="SEO Alt Text (for images)"
          value={altText}
          onChange={(e) => setAltText(e.target.value)}
          className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as GalleryItem['category'])}
          className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
        >
          <option value="Store Interior">Store Interior</option>
          <option value="Designer Frames">Designer Frames</option>
          <option value="Sunglasses">Sunglasses</option>
          <option value="Eye Exam Suite">Eye Exam Suite</option>
        </select>
        <input
          type="text"
          placeholder="Caption (optional)"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />
        <input
          type="file"
          accept="image/*,video/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
        />
        <input
          type="text"
          placeholder="Or paste Image / Video URL (https://...)"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />
        <div className="md:col-span-3 flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500">
            Supports JPG, PNG, WebP, SVG, MP4, WebM, MOV.
            {file ? ` Selected: ${file.name}` : ''}
          </span>
          <button
            type="submit"
            disabled={uploading}
            className="inline-flex items-center justify-center gap-2 bg-[#C42382] hover:bg-[#a81c6f] text-white font-bold text-sm rounded-xl px-5 py-2.5 disabled:opacity-60 transition"
          >
            <Upload className="w-4 h-4" />
            {uploading ? 'Uploading...' : 'Upload / Add Media'}
          </button>
        </div>
      </form>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by title, filename, URL, or alt text..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'image', 'video'] as const).map((mf) => (
            <button
              key={mf}
              type="button"
              onClick={() => setMediaFilter(mf)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                mediaFilter === mf
                  ? 'bg-[#163A63] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {mf === 'image' && <ImageIcon className="w-3.5 h-3.5" />}
              {mf === 'video' && <Film className="w-3.5 h-3.5" />}
              <span className="capitalize">{mf === 'all' ? 'All Media' : `${mf}s`}</span>
            </button>
          ))}

          {viewMode === 'gallery' && (
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold bg-white"
            >
              <option value="All">All Categories</option>
              <option value="Store Interior">Store Interior</option>
              <option value="Designer Frames">Designer Frames</option>
              <option value="Sunglasses">Sunglasses</option>
              <option value="Eye Exam Suite">Eye Exam Suite</option>
            </select>
          )}
        </div>
      </div>

      {/* Media Grid */}
      {viewMode === 'gallery' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredGallery.map((g) => {
            const isVid = isVideoItem(g.imageUrl, g.mediaType);
            return (
              <div
                key={g.id}
                onClick={() => openGalleryModal(g)}
                className="group cursor-pointer bg-white rounded-xl border border-slate-200 hover:border-[#C42382] overflow-hidden shadow-sm hover:shadow-md transition"
              >
                <div className="relative h-36 bg-slate-100">
                  {isVid ? (
                    <video
                      src={g.imageUrl}
                      className="w-full h-full object-cover"
                      muted
                      playsInline
                    />
                  ) : (
                    <img
                      src={g.imageUrl}
                      alt={g.altText || g.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-black/70 text-white">
                    {isVid ? <Film className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
                    {isVid ? 'VIDEO' : 'IMG'}
                  </span>
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">{g.title}</div>
                    <div className="text-[11px] text-slate-500 truncate">{g.imageUrl}</div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        copyText(g.imageUrl, `card-${g.id}`);
                      }}
                      className="p-1.5 text-slate-600 hover:text-[#C42382] hover:bg-pink-50 rounded-lg"
                      title="Copy media URL"
                    >
                      {copiedKey === `card-${g.id}` ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(g.id);
                      }}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                      title="Delete media"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : loadingServer ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          Scanning server media directories...
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {filteredServer.map((asset) => (
            <div
              key={asset.url}
              onClick={() => openServerModal(asset)}
              className="group cursor-pointer bg-white rounded-xl border border-slate-200 hover:border-[#C42382] overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className="relative h-32 bg-slate-100 flex items-center justify-center p-2">
                {asset.mediaType === 'video' ? (
                  <video src={asset.url} className="w-full h-full object-cover" muted playsInline />
                ) : (
                  <img src={asset.url} alt={asset.name} className="max-h-full max-w-full object-contain" />
                )}
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-900/75 text-white">
                  {asset.folder}
                </span>
              </div>
              <div className="p-2.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">{asset.name}</div>
                  <div className="text-[10px] text-slate-500 truncate">{asset.url}</div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    copyText(asset.url, `srv-${asset.url}`);
                  }}
                  className="p-1.5 text-slate-600 hover:text-[#C42382] hover:bg-pink-50 rounded-lg shrink-0"
                  title="Copy URL"
                >
                  {copiedKey === `srv-${asset.url}` ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Media Inspector & URL Copy Modal */}
      {(selectedGallery || selectedServer) && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => {
            setSelectedGallery(null);
            setSelectedServer(null);
          }}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                {activeIsVideo ? (
                  <Film className="w-5 h-5 text-[#C42382]" />
                ) : (
                  <ImageIcon className="w-5 h-5 text-[#163A63]" />
                )}
                <h2 className="font-extrabold text-slate-900 text-base">
                  Media Details &amp; URL
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedGallery(null);
                  setSelectedServer(null);
                }}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Preview */}
              <div className="bg-slate-100 rounded-2xl overflow-hidden flex items-center justify-center min-h-[220px] border border-slate-200">
                {activeIsVideo ? (
                  <video src={activeUrl} controls className="w-full max-h-72 object-contain" />
                ) : (
                  <img src={activeUrl} alt={activeAlt} className="w-full max-h-72 object-contain" />
                )}
              </div>

              {/* URLs & Metadata */}
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Relative Media URL (Recommended for CMS)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={activeUrl}
                      onClick={(e) => (e.target as HTMLInputElement).select()}
                      className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-mono text-slate-800"
                    />
                    <button
                      type="button"
                      onClick={() => copyText(activeUrl, 'modal-rel')}
                      className="inline-flex items-center gap-1.5 bg-[#163A63] text-white text-xs font-bold px-3.5 py-2 rounded-xl hover:bg-[#0f2947]"
                    >
                      {copiedKey === 'modal-rel' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedKey === 'modal-rel' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Full URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={activeFullUrl}
                      onClick={(e) => (e.target as HTMLInputElement).select()}
                      className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-mono text-slate-800"
                    />
                    <button
                      type="button"
                      onClick={() => copyText(activeFullUrl, 'modal-full')}
                      className="inline-flex items-center gap-1.5 bg-slate-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl hover:bg-slate-900"
                    >
                      {copiedKey === 'modal-full' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedKey === 'modal-full' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(activeHtmlSnippet, 'modal-html')}
                    className="inline-flex items-center gap-1.5 bg-pink-50 text-[#C42382] border border-pink-200 text-xs font-bold px-3.5 py-2 rounded-xl hover:bg-pink-100"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    {copiedKey === 'modal-html' ? 'HTML Copied!' : 'Copy HTML Tag'}
                  </button>
                  <a
                    href={activeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 text-xs font-bold px-3.5 py-2 rounded-xl hover:bg-slate-200"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open File
                  </a>
                </div>

                {selectedGallery && (
                  <div className="pt-3 border-t border-slate-200 space-y-3">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      Edit Media Details
                    </div>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="Title"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={editAlt}
                      onChange={(e) => setEditAlt(e.target.value)}
                      placeholder="SEO Alt Text"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={editCaption}
                      onChange={(e) => setEditCaption(e.target.value)}
                      placeholder="Caption"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                    <select
                      value={editCategory}
                      onChange={(e) => setEditCategory(e.target.value as GalleryItem['category'])}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs bg-white"
                    >
                      <option value="Store Interior">Store Interior</option>
                      <option value="Designer Frames">Designer Frames</option>
                      <option value="Sunglasses">Sunglasses</option>
                      <option value="Eye Exam Suite">Eye Exam Suite</option>
                    </select>
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => handleDelete(selectedGallery.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:bg-red-50 px-3 py-2 rounded-xl"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                      <button
                        type="button"
                        disabled={savingEdit}
                        onClick={handleSaveMetadata}
                        className="inline-flex items-center gap-1.5 bg-[#C42382] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#a81c6f] disabled:opacity-60"
                      >
                        <Save className="w-3.5 h-3.5" />
                        {savingEdit ? 'Saving...' : 'Save Changes'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
