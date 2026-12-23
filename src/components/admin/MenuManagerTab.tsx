'use client';

import React, { useState, useEffect } from 'react';
import {
  Save,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  ChevronDown,
  ChevronRight,
  RotateCcw,
  Code2,
  Link as LinkIcon,
  LayoutGrid,
  Sparkles,
} from 'lucide-react';
import type { CmsPage, MegaMenuColumn, MegaMenuLink, MenuItem } from '@/lib/cms/types';
import { DEFAULT_MENUS } from '@/lib/cms/defaultMenus';

interface MenuManagerTabProps {
  menus: MenuItem[];
  pages: CmsPage[];
  onSaved: () => Promise<void> | void;
  notify: (msg: string) => void;
}

const ICON_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'eye', label: 'Eye' },
  { value: 'smile', label: 'Smile (Kids)' },
  { value: 'droplet', label: 'Droplet (Diabetic)' },
  { value: 'droplets', label: 'Droplets (Dry Eye)' },
  { value: 'circle-dot', label: 'Contact Lens' },
  { value: 'target', label: 'Target (Myopia)' },
  { value: 'search', label: 'Search (Diagnostics)' },
  { value: 'zap', label: 'Zap (Urgent)' },
  { value: 'map-pin', label: 'Map Pin (Location)' },
  { value: 'sparkles', label: 'Sparkles (Eyewear)' },
  { value: 'file-text', label: 'Page / Guide' },
];

export default function MenuManagerTab({ menus, pages, onSaved, notify }: MenuManagerTabProps) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showJson, setShowJson] = useState(false);
  const [rawJson, setRawJson] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const sorted = [...menus].sort((a, b) => a.sortOrder - b.sortOrder);
    setItems(sorted);
    setRawJson(JSON.stringify(sorted, null, 2));
    if (sorted.length > 0 && !expandedId) {
      const firstMega = sorted.find((m) => m.type === 'mega');
      setExpandedId(firstMega?.id || sorted[0].id);
    }
  }, [menus]);

  const syncItems = (next: MenuItem[]) => {
    const reindexed = next.map((m, i) => ({ ...m, sortOrder: i + 1 }));
    setItems(reindexed);
    setRawJson(JSON.stringify(reindexed, null, 2));
  };

  const moveTopItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    syncItems(copy);
  };

  const updateItem = (id: string, patch: Partial<MenuItem>) => {
    syncItems(items.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  const addTopItem = () => {
    const newItem: MenuItem = {
      id: `menu-${Date.now()}`,
      label: 'New Menu Item',
      href: '/',
      type: 'link',
      megaStyle: 'compact',
      columns: [],
      sortOrder: items.length + 1,
    };
    syncItems([...items, newItem]);
    setExpandedId(newItem.id);
  };

  const removeTopItem = (id: string) => {
    syncItems(items.filter((m) => m.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  const addColumn = (menuId: string) => {
    const target = items.find((m) => m.id === menuId);
    if (!target) return;
    const cols: MegaMenuColumn[] = [
      ...(target.columns || []),
      { title: 'New Column', items: [{ label: 'New Link', href: '/' }] },
    ];
    updateItem(menuId, { columns: cols });
  };

  const updateColumn = (menuId: string, colIdx: number, patch: Partial<MegaMenuColumn>) => {
    const target = items.find((m) => m.id === menuId);
    if (!target) return;
    const cols = [...(target.columns || [])];
    cols[colIdx] = { ...cols[colIdx], ...patch };
    updateItem(menuId, { columns: cols });
  };

  const removeColumn = (menuId: string, colIdx: number) => {
    const target = items.find((m) => m.id === menuId);
    if (!target) return;
    updateItem(menuId, {
      columns: (target.columns || []).filter((_, i) => i !== colIdx),
    });
  };

  const addSubLink = (menuId: string, colIdx: number) => {
    const target = items.find((m) => m.id === menuId);
    if (!target) return;
    const cols = [...(target.columns || [])];
    cols[colIdx] = {
      ...cols[colIdx],
      items: [...cols[colIdx].items, { label: 'New Sub-Page', href: '/' }],
    };
    updateItem(menuId, { columns: cols });
  };

  const updateSubLink = (
    menuId: string,
    colIdx: number,
    linkIdx: number,
    patch: Partial<MegaMenuLink>,
  ) => {
    const target = items.find((m) => m.id === menuId);
    if (!target) return;
    const cols = [...(target.columns || [])];
    const links = [...cols[colIdx].items];
    links[linkIdx] = { ...links[linkIdx], ...patch };
    cols[colIdx] = { ...cols[colIdx], items: links };
    updateItem(menuId, { columns: cols });
  };

  const moveSubLink = (menuId: string, colIdx: number, linkIdx: number, dir: -1 | 1) => {
    const target = items.find((m) => m.id === menuId);
    if (!target) return;
    const cols = [...(target.columns || [])];
    const links = [...cols[colIdx].items];
    const to = linkIdx + dir;
    if (to < 0 || to >= links.length) return;
    [links[linkIdx], links[to]] = [links[to], links[linkIdx]];
    cols[colIdx] = { ...cols[colIdx], items: links };
    updateItem(menuId, { columns: cols });
  };

  const removeSubLink = (menuId: string, colIdx: number, linkIdx: number) => {
    const target = items.find((m) => m.id === menuId);
    if (!target) return;
    const cols = [...(target.columns || [])];
    cols[colIdx] = {
      ...cols[colIdx],
      items: cols[colIdx].items.filter((_, i) => i !== linkIdx),
    };
    updateItem(menuId, { columns: cols });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      let payload = items;
      if (showJson) {
        try {
          payload = JSON.parse(rawJson) as MenuItem[];
        } catch {
          notify('Invalid JSON format. Please check syntax.');
          setSaving(false);
          return;
        }
      }
      const res = await fetch('/api/cms/menus', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ menus: payload }),
      });
      if (res.ok) {
        await onSaved();
        notify('Mega Menu & Navigation saved!');
      } else {
        notify('Failed to save navigation.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = () => {
    syncItems(DEFAULT_MENUS);
    notify('Loaded default navigation (click Save Navigation to apply).');
  };

  const quickRouteOptions = [
    { label: 'Home (/)', href: '/' },
    { label: 'Blog (/blog)', href: '/blog' },
    { label: 'Gallery (/gallery)', href: '/gallery' },
    { label: 'Contact Us (/contact)', href: '/contact' },
    { label: 'Book Appointment (/book-appointment)', href: '/book-appointment' },
    ...pages.map((p) => ({ label: `${p.title} (/${p.slug})`, href: `/${p.slug}` })),
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Mega Menu &amp; Navigation</h1>
          <p className="text-sm text-slate-500">
            Visually manage top-level links, dropdowns, full-width mega menus, icons, descriptions, and CTA buttons.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowJson(!showJson)}
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl border transition ${
              showJson
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            {showJson ? 'Visual Editor' : 'JSON Mode'}
          </button>
          <button
            type="button"
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-2 bg-[#005A8D] hover:bg-[#00466e] text-white font-bold text-sm px-5 py-2.5 rounded-xl disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Navigation'}
          </button>
        </div>
      </div>

      {showJson ? (
        <textarea
          value={rawJson}
          onChange={(e) => setRawJson(e.target.value)}
          rows={24}
          className="w-full font-mono text-xs bg-white border border-slate-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-[#005A8D]"
        />
      ) : (
        <div className="space-y-3">
          {items.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            const totalSub = (item.columns || []).reduce((acc, c) => acc + c.items.length, 0);

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs"
              >
                {/* Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-slate-50 border-b border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="flex items-center gap-2.5 text-left"
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-[#005A8D]" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                    <span className="font-extrabold text-slate-900 text-sm">{item.label}</span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        item.type === 'cta'
                          ? 'bg-pink-100 text-[#C42382]'
                          : item.type === 'mega'
                          ? 'bg-blue-100 text-[#005A8D]'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {item.type === 'mega'
                        ? `${item.megaStyle === 'compact' ? 'Dropdown' : 'Mega Menu'} (${totalSub})`
                        : item.type === 'cta'
                        ? 'CTA Button'
                        : 'Link'}
                    </span>
                    <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                      {item.href}
                    </span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveTopItem(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                      title="Move Up"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveTopItem(idx, 1)}
                      disabled={idx === items.length - 1}
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                      title="Move Down"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeTopItem(item.id)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                      title="Delete Menu Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Expanded Editor */}
                {isExpanded && (
                  <div className="p-5 space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Menu Label
                        </label>
                        <input
                          type="text"
                          value={item.label}
                          onChange={(e) => updateItem(item.id, { label: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Target URL
                        </label>
                        <input
                          type="text"
                          value={item.href}
                          onChange={(e) => updateItem(item.id, { href: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Menu Type
                        </label>
                        <select
                          value={item.type}
                          onChange={(e) =>
                            updateItem(item.id, {
                              type: e.target.value as MenuItem['type'],
                              columns:
                                e.target.value === 'mega' && (!item.columns || item.columns.length === 0)
                                  ? [{ title: 'Menu Column', items: [{ label: 'New Link', href: '/' }] }]
                                  : item.columns,
                            })
                          }
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                        >
                          <option value="link">Simple Link</option>
                          <option value="mega">Mega / Dropdown Menu</option>
                          <option value="cta">Right Pill CTA Button</option>
                        </select>
                      </div>
                      {item.type === 'mega' && (
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1">
                            Dropdown Style
                          </label>
                          <select
                            value={item.megaStyle || 'full'}
                            onChange={(e) =>
                              updateItem(item.id, {
                                megaStyle: e.target.value as 'full' | 'compact',
                              })
                            }
                            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                          >
                            <option value="full">Full-Width Mega Menu</option>
                            <option value="compact">Compact Popover Dropdown</option>
                          </select>
                        </div>
                      )}
                    </div>

                    {/* Mega Menu Columns & Sub-Items */}
                    {item.type === 'mega' && (
                      <div className="space-y-4 pt-2 border-t border-slate-100">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#005A8D]">
                            <LayoutGrid className="w-4 h-4" />
                            Dropdown Columns &amp; Links
                          </div>
                          <button
                            type="button"
                            onClick={() => addColumn(item.id)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#005A8D] hover:bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Column
                          </button>
                        </div>

                        {(item.columns || []).map((col, colIdx) => (
                          <div
                            key={`${item.id}-col-${colIdx}`}
                            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <input
                                type="text"
                                value={col.title}
                                onChange={(e) =>
                                  updateColumn(item.id, colIdx, { title: e.target.value })
                                }
                                placeholder="Column Heading"
                                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 flex-1 max-w-xs"
                              />
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => addSubLink(item.id, colIdx)}
                                  className="inline-flex items-center gap-1 text-xs font-bold bg-white border border-slate-300 px-2.5 py-1.5 rounded-lg hover:bg-slate-100"
                                >
                                  <Plus className="w-3.5 h-3.5" /> Add Link
                                </button>
                                <button
                                  type="button"
                                  onClick={() => removeColumn(item.id, colIdx)}
                                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                                  title="Delete Column"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            <div className="space-y-2">
                              {col.items.map((sub, linkIdx) => (
                                <div
                                  key={`${item.id}-col-${colIdx}-link-${linkIdx}`}
                                  className="bg-white rounded-xl border border-slate-200 p-3 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center"
                                >
                                  <input
                                    type="text"
                                    value={sub.label}
                                    onChange={(e) =>
                                      updateSubLink(item.id, colIdx, linkIdx, {
                                        label: e.target.value,
                                      })
                                    }
                                    placeholder="Link Label"
                                    className="md:col-span-3 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                                  />
                                  <div className="md:col-span-3 flex gap-1">
                                    <input
                                      type="text"
                                      value={sub.href}
                                      onChange={(e) =>
                                        updateSubLink(item.id, colIdx, linkIdx, {
                                          href: e.target.value,
                                        })
                                      }
                                      placeholder="/path"
                                      className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono"
                                    />
                                    <select
                                      value=""
                                      onChange={(e) => {
                                        if (e.target.value) {
                                          updateSubLink(item.id, colIdx, linkIdx, {
                                            href: e.target.value,
                                          });
                                        }
                                      }}
                                      title="Pick from CMS Pages"
                                      className="w-8 rounded-lg border border-slate-300 bg-slate-50 text-xs px-1"
                                    >
                                      <option value="">↗</option>
                                      {quickRouteOptions.map((opt) => (
                                        <option key={opt.href} value={opt.href}>
                                          {opt.label}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                  <input
                                    type="text"
                                    value={sub.description || ''}
                                    onChange={(e) =>
                                      updateSubLink(item.id, colIdx, linkIdx, {
                                        description: e.target.value,
                                      })
                                    }
                                    placeholder="Short description (optional)"
                                    className="md:col-span-3 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                                  />
                                  <select
                                    value={sub.icon || ''}
                                    onChange={(e) =>
                                      updateSubLink(item.id, colIdx, linkIdx, {
                                        icon: e.target.value || undefined,
                                      })
                                    }
                                    className="md:col-span-2 rounded-lg border border-slate-300 px-2 py-1.5 text-xs bg-white"
                                  >
                                    {ICON_OPTIONS.map((ic) => (
                                      <option key={ic.value} value={ic.value}>
                                        {ic.label}
                                      </option>
                                    ))}
                                  </select>
                                  <div className="md:col-span-1 flex items-center justify-end gap-1">
                                    <button
                                      type="button"
                                      onClick={() => moveSubLink(item.id, colIdx, linkIdx, -1)}
                                      disabled={linkIdx === 0}
                                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                                      title="Move Up"
                                    >
                                      <ArrowUp className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => moveSubLink(item.id, colIdx, linkIdx, 1)}
                                      disabled={linkIdx === col.items.length - 1}
                                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                                      title="Move Down"
                                    >
                                      <ArrowDown className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => removeSubLink(item.id, colIdx, linkIdx)}
                                      className="p-1 text-red-500 hover:bg-red-50 rounded"
                                      title="Remove Link"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}

                        {/* Right-side CTA Card (for Full-Width Mega Menu) */}
                        {item.megaStyle !== 'compact' && (
                          <div className="rounded-2xl border border-pink-200 bg-pink-50/50 p-4 space-y-3">
                            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#C42382]">
                              <Sparkles className="w-4 h-4" />
                              Mega Menu Right CTA Card
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <input
                                type="text"
                                value={item.megaHeaderTitle || ''}
                                onChange={(e) =>
                                  updateItem(item.id, { megaHeaderTitle: e.target.value })
                                }
                                placeholder="Eyebrow (e.g. Not sure where to start?)"
                                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                              />
                              <input
                                type="text"
                                value={item.megaFooterText || ''}
                                onChange={(e) =>
                                  updateItem(item.id, { megaFooterText: e.target.value })
                                }
                                placeholder="Card Heading / Message"
                                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                              />
                              <input
                                type="text"
                                value={item.megaFooterCtaLabel || ''}
                                onChange={(e) =>
                                  updateItem(item.id, { megaFooterCtaLabel: e.target.value })
                                }
                                placeholder="CTA Button Label (e.g. Book an exam)"
                                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                              />
                              <input
                                type="text"
                                value={item.megaFooterCtaHref || ''}
                                onChange={(e) =>
                                  updateItem(item.id, { megaFooterCtaHref: e.target.value })
                                }
                                placeholder="CTA Button URL (e.g. /book-appointment)"
                                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-mono"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={addTopItem}
            className="w-full py-3.5 rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#005A8D] text-slate-600 hover:text-[#005A8D] font-bold text-sm flex items-center justify-center gap-2 transition"
          >
            <LinkIcon className="w-4 h-4" />
            Add Top-Level Menu Item
          </button>
        </div>
      )}
    </div>
  );
}
