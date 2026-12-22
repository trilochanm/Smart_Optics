'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Plus,
  Save,
  Trash2,
  Eye,
  EyeOff,
  RotateCcw,
  ExternalLink,
  LayoutTemplate,
  Users,
  Grid,
  Tag,
  Image as ImageIcon,
  FileText,
  CheckSquare,
  ListOrdered,
  HelpCircle,
  Megaphone,
  ChevronDown,
  ChevronRight,
  Code,
  Columns,
  Monitor,
} from 'lucide-react';
import HtmlEditor from './HtmlEditor';
import PageLivePreview from './PageLivePreview';
import { DEFAULT_SECTION_ORDER, resolvePageSections } from '@/lib/cms/pageDefaults';
import type {
  CmsPage,
  CustomHtmlBlock,
  FaqItem,
  PageSectionKey,
  PageSections,
  PageSeo,
} from '@/lib/cms/types';

interface PageFullEditorProps {
  page: Partial<CmsPage>;
  defaultFaqs: FaqItem[];
  clinicAddress: string;
  onChange: (updated: Partial<CmsPage>) => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete?: (id: string) => void;
}

const SITE_IMAGE_PRESETS = [
  { label: 'Clinic Exam Suite', url: '/images/site/eye-clinic.jpg' },
  { label: 'Optometrist Team', url: '/images/site/optometrist-team.jpg' },
  { label: 'OCT & Eye Tech', url: '/images/site/eye-tech-oct.jpg' },
  { label: 'Kids & Family Care', url: '/images/site/hero-1.jpg' },
  { label: 'Designer Frames', url: '/images/gallery/gallery-02.jpg' },
  { label: 'Sunglasses', url: '/images/site/sunglasses.png' },
  { label: 'Contact Lenses', url: '/images/site/contact-lens.jpg' },
  { label: 'Showroom / Practice', url: '/images/site/why-choose-us.jpg' },
];

type BuiltinKey = Exclude<PageSectionKey, `custom:${string}`>;

const SECTION_META: Record<
  BuiltinKey,
  { label: string; desc: string; icon: React.ElementType; toggleKey: keyof PageSections }
> = {
  team: {
    label: 'Team Profiles Grid',
    desc: 'Optometrists & optical specialist cards with photos & bios',
    icon: Users,
    toggleKey: 'showTeamGrid',
  },
  features: {
    label: '4-Card Feature Grid',
    desc: '4-column icon & highlight cards',
    icon: Grid,
    toggleKey: 'showFeatureGrid',
  },
  brands: {
    label: 'Eyewear Brands Grid',
    desc: '8-brand showcase grid on soft pink band',
    icon: Tag,
    toggleKey: 'showBrandsGrid',
  },
  practice: {
    label: 'Practice Photos Strip',
    desc: '3-column clinic & showroom photo gallery',
    icon: ImageIcon,
    toggleKey: 'showPracticeGallery',
  },
  editorial: {
    label: 'Editorial HTML & Visit Card',
    desc: 'Rich HTML content block + sidebar clinic hours card',
    icon: FileText,
    toggleKey: 'showEditorial',
  },
  checklist: {
    label: 'Exam Checklist (2 Columns)',
    desc: '"Is This Exam For You?" & "What to Bring" lists',
    icon: CheckSquare,
    toggleKey: 'showChecklist',
  },
  expect: {
    label: 'Step-by-Step Banner',
    desc: 'Dark navy "What to expect" 4-step process banner',
    icon: ListOrdered,
    toggleKey: 'showExpectSteps',
  },
  faqs: {
    label: 'Page FAQs Accordion',
    desc: '2-column expandable question & answer list',
    icon: HelpCircle,
    toggleKey: 'showFaqs',
  },
  serving: {
    label: 'Proudly Serving CTA Band',
    desc: 'Bottom Mississauga community call-to-action banner',
    icon: Megaphone,
    toggleKey: 'showServingBand',
  },
};

export default function PageFullEditor({
  page,
  defaultFaqs,
  clinicAddress,
  onChange,
  onSave,
  onCancel,
  onDelete,
}: PageFullEditorProps) {
  const sec = resolvePageSections(page, defaultFaqs, clinicAddress);
  const [activeBlock, setActiveBlock] = useState<string>('hero');
  const [showInserter, setShowInserter] = useState(false);
  const [viewMode, setViewMode] = useState<'blocks' | 'split' | 'preview'>('blocks');

  const updateSections = (patch: Partial<PageSections>) => {
    onChange({
      ...page,
      sections: {
        ...sec,
        ...patch,
      },
    });
  };

  const updateSeo = (patch: Partial<PageSeo>) => {
    onChange({
      ...page,
      seo: {
        ...(page.seo || {}),
        ...patch,
      },
    });
  };

  const resetToDefaults = () => {
    const { sections: _removed, ...rest } = page;
    void _removed;
    onChange({ ...rest, sections: undefined });
  };

  const isCustomKey = (key: PageSectionKey): key is `custom:${string}` => key.startsWith('custom:');

  const getCustomBlock = (key: PageSectionKey): CustomHtmlBlock | undefined => {
    if (!isCustomKey(key)) return undefined;
    const id = key.slice(7);
    return sec.customBlocks.find((b) => b.id === id);
  };

  const isSectionVisible = (key: PageSectionKey): boolean => {
    if (isCustomKey(key)) {
      return Boolean(getCustomBlock(key)?.visible);
    }
    const toggleKey = SECTION_META[key].toggleKey;
    return Boolean(sec[toggleKey]);
  };

  const toggleSectionVisibility = (key: PageSectionKey) => {
    if (isCustomKey(key)) {
      const id = key.slice(7);
      updateSections({
        customBlocks: sec.customBlocks.map((b) =>
          b.id === id ? { ...b, visible: !b.visible } : b
        ),
      });
      return;
    }
    const toggleKey = SECTION_META[key].toggleKey;
    updateSections({ [toggleKey]: !sec[toggleKey] } as Partial<PageSections>);
  };

  const addCustomHtmlBlock = () => {
    const id = `blk_${Date.now()}`;
    const newKey: PageSectionKey = `custom:${id}`;
    const newBlock: CustomHtmlBlock = {
      id,
      title: 'Custom Section Title',
      eyebrow: 'SPECIAL FEATURE',
      html: '<p>Write or paste your custom HTML content here...</p>',
      visible: true,
    };
    updateSections({
      customBlocks: [...sec.customBlocks, newBlock],
      sectionOrder: [...sec.sectionOrder, newKey],
    });
    setActiveBlock(newKey);
    setShowInserter(false);
  };

  const removeCustomBlock = (key: `custom:${string}`) => {
    const id = key.slice(7);
    updateSections({
      customBlocks: sec.customBlocks.filter((b) => b.id !== id),
      sectionOrder: sec.sectionOrder.filter((k) => k !== key),
    });
    if (activeBlock === key) setActiveBlock('hero');
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const nextOrder = [...sec.sectionOrder];
    const target = index + direction;
    if (target < 0 || target >= nextOrder.length) return;
    [nextOrder[index], nextOrder[target]] = [nextOrder[target], nextOrder[index]];
    updateSections({ sectionOrder: nextOrder });
  };

  const hiddenSections = DEFAULT_SECTION_ORDER.filter((k) => !isSectionVisible(k));

  const getBlockLabel = (key: PageSectionKey): string => {
    if (isCustomKey(key)) {
      return getCustomBlock(key)?.title || 'Custom HTML Block';
    }
    return SECTION_META[key].label;
  };

  const getBlockSummary = (key: PageSectionKey): string => {
    if (isCustomKey(key)) {
      const b = getCustomBlock(key);
      return b?.eyebrow ? `${b.eyebrow} • Custom HTML Block` : 'Custom HTML Block';
    }
    switch (key) {
      case 'team':
        return `${sec.teamHeading} (${sec.teamMembers.length} profiles)`;
      case 'features':
        return `${sec.featureHeading} (${sec.featureCards.length} cards)`;
      case 'brands':
        return `${sec.brandsHeading} (${sec.brandItems.length} brands)`;
      case 'practice':
        return `${sec.practiceHeading} (${sec.practicePhotos.length} photos)`;
      case 'editorial':
        return `${sec.editorialEyebrow} • ${sec.showVisitCard ? 'With Visit Card' : 'Full Width'}`;
      case 'checklist':
        return `${sec.checklistEyebrow} (${sec.checklistLeft.length + sec.checklistRight.length} items)`;
      case 'expect':
        return `${sec.expectHeading} (${sec.expectSteps.length} steps)`;
      case 'faqs':
        return `${sec.faqsHeading} (${sec.faqs.length} FAQs)`;
      case 'serving':
        return sec.servingHeading;
    }
  };

  const renderBlocksCanvas = () => (
    <div className="space-y-3.5">
      {/* PINNED HERO BLOCK */}
      <div
        className={`bg-white rounded-2xl border transition overflow-hidden ${
          activeBlock === 'hero'
            ? 'border-[#005A8D] ring-2 ring-[#005A8D]/15 shadow-sm'
            : 'border-slate-200'
        }`}
      >
        <div
          onClick={() => setActiveBlock(activeBlock === 'hero' ? '' : 'hero')}
          className="cursor-pointer flex items-center justify-between px-4 py-3 bg-[#F4F9FD] border-b border-slate-200"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#005A8D] text-white flex items-center justify-center">
              <LayoutTemplate className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#005A8D]">
                Hero Banner Block (Top of Page)
              </div>
              <div className="text-xs text-slate-600 font-medium truncate max-w-md">
                {sec.heroHeading}
              </div>
            </div>
          </div>
          <span className="text-slate-500">
            {activeBlock === 'hero' ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </span>
        </div>

        {activeBlock === 'hero' && (
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Page Title *
              </label>
              <input
                type="text"
                value={page.title || ''}
                onChange={(e) => onChange({ ...page, title: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Pink Badge Pill
              </label>
              <input
                type="text"
                value={sec.heroBadge}
                onChange={(e) => updateSections({ heroBadge: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Hero H1 Headline
              </label>
              <input
                type="text"
                value={sec.heroHeading}
                onChange={(e) => updateSections({ heroHeading: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Hero Subtitle / Intro Copy
              </label>
              <textarea
                rows={2}
                value={page.subtitle || ''}
                onChange={(e) => onChange({ ...page, subtitle: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <label className="block text-xs font-bold uppercase text-slate-600">
                Hero Image URL or Quick Pick
              </label>
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={page.heroImage || ''}
                  onChange={(e) => onChange({ ...page, heroImage: e.target.value })}
                  className="flex-1 min-w-[220px] rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  placeholder="/images/site/eye-clinic.jpg"
                />
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) onChange({ ...page, heroImage: e.target.value });
                  }}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold bg-slate-50"
                >
                  <option value="">Choose site photo...</option>
                  {SITE_IMAGE_PRESETS.map((img) => (
                    <option key={img.url} value={img.url}>
                      {img.label}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                value={page.seo?.heroImageAlt || ''}
                onChange={(e) => updateSeo({ heroImageAlt: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                placeholder={`Hero Image Alt Tag (e.g., ${page.title || 'Optometry clinic'} in Mississauga)`}
              />
            </div>

            {page.category !== 'eye-exams' && (
              <div className="md:col-span-2 space-y-2 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase text-slate-600">
                    Right Highlight Card Bullets
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      updateSections({
                        summaryBullets: [...sec.summaryBullets, 'New highlight'],
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#005A8D]"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Bullet
                  </button>
                </div>
                {sec.summaryBullets.map((b, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      value={b}
                      onChange={(e) => {
                        const next = [...sec.summaryBullets];
                        next[idx] = e.target.value;
                        updateSections({ summaryBullets: next });
                      }}
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateSections({
                          summaryBullets: sec.summaryBullets.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* REORDERABLE SECTION BLOCKS */}
      {sec.sectionOrder.map((key, idx) => {
        const customBlock = getCustomBlock(key);
        const isCustom = Boolean(customBlock);
        const visible = isSectionVisible(key);
        const isOpen = activeBlock === key;
        const BlockIcon = isCustom ? Code : SECTION_META[key as BuiltinKey].icon;

        return (
          <div
            key={key}
            className={`bg-white rounded-2xl border transition overflow-hidden ${
              !visible
                ? 'border-dashed border-slate-300 opacity-65'
                : isOpen
                ? 'border-[#005A8D] ring-2 ring-[#005A8D]/15 shadow-sm'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            {/* WordPress Block Toolbar Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-50 border-b border-slate-200">
              <button
                type="button"
                onClick={() => setActiveBlock(isOpen ? '' : key)}
                className="flex items-center gap-2.5 text-left flex-1 min-w-0"
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    visible ? 'bg-[#FCE7F5] text-[#CE278F]' : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  <BlockIcon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-slate-900">
                      {getBlockLabel(key)}
                    </span>
                    {!visible && (
                      <span className="text-[10px] font-bold uppercase bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">
                        Hidden
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    {getBlockSummary(key)}
                  </div>
                </div>
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveSection(idx, -1)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                  title="Move section up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === sec.sectionOrder.length - 1}
                  onClick={() => moveSection(idx, 1)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                  title="Move section down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleSectionVisibility(key)}
                  className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg transition ${
                    visible
                      ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                  }`}
                >
                  {visible ? (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Visible</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Hidden</span>
                    </>
                  )}
                </button>
                {isCustom && isCustomKey(key) && (
                  <button
                    type="button"
                    onClick={() => removeCustomBlock(key)}
                    className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                    title="Delete custom block"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveBlock(isOpen ? '' : key)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200"
                >
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Inline Block Body Editor */}
            {isOpen && (
              <div className="p-5 space-y-4">
                {customBlock && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        value={customBlock.eyebrow}
                        placeholder="Section Eyebrow"
                        onChange={(e) =>
                          updateSections({
                            customBlocks: sec.customBlocks.map((b) =>
                              b.id === customBlock.id ? { ...b, eyebrow: e.target.value } : b
                            ),
                          })
                        }
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                      <input
                        value={customBlock.title}
                        placeholder="Section Heading"
                        onChange={(e) =>
                          updateSections({
                            customBlocks: sec.customBlocks.map((b) =>
                              b.id === customBlock.id ? { ...b, title: e.target.value } : b
                            ),
                          })
                        }
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
                      />
                    </div>
                    <HtmlEditor
                      value={customBlock.html}
                      onChange={(html) =>
                        updateSections({
                          customBlocks: sec.customBlocks.map((b) =>
                            b.id === customBlock.id ? { ...b, html } : b
                          ),
                        })
                      }
                    />
                  </>
                )}

                {key === 'features' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        value={sec.featureEyebrow}
                        placeholder="Eyebrow"
                        onChange={(e) => updateSections({ featureEyebrow: e.target.value })}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                      <input
                        value={sec.featureHeading}
                        placeholder="Section Heading"
                        onChange={(e) => updateSections({ featureHeading: e.target.value })}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
                      />
                    </div>
                    <div className="space-y-2.5">
                      {sec.featureCards.map((c, cIdx) => (
                        <div
                          key={cIdx}
                          className="grid grid-cols-1 md:grid-cols-12 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 items-center"
                        >
                          <input
                            value={c.title}
                            placeholder="Card title"
                            onChange={(e) => {
                              const next = [...sec.featureCards];
                              next[cIdx] = { ...next[cIdx], title: e.target.value };
                              updateSections({ featureCards: next });
                            }}
                            className="md:col-span-4 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
                          />
                          <input
                            value={c.desc}
                            placeholder="Card description"
                            onChange={(e) => {
                              const next = [...sec.featureCards];
                              next[cIdx] = { ...next[cIdx], desc: e.target.value };
                              updateSections({ featureCards: next });
                            }}
                            className="md:col-span-7 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateSections({
                                featureCards: sec.featureCards.filter((_, i) => i !== cIdx),
                              })
                            }
                            className="md:col-span-1 justify-self-end p-2 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          updateSections({
                            featureCards: [
                              ...sec.featureCards,
                              { title: 'New Feature', desc: 'Description' },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005A8D]"
                      >
                        <Plus className="w-4 h-4" /> Add Card
                      </button>
                    </div>
                  </>
                )}

                {key === 'team' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        value={sec.teamEyebrow}
                        onChange={(e) => updateSections({ teamEyebrow: e.target.value })}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                      <input
                        value={sec.teamHeading}
                        onChange={(e) => updateSections({ teamHeading: e.target.value })}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
                      />
                    </div>
                    {sec.teamMembers.map((m, mIdx) => (
                      <div
                        key={mIdx}
                        className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                          <input
                            value={m.name}
                            placeholder="Name"
                            onChange={(e) => {
                              const next = [...sec.teamMembers];
                              next[mIdx] = { ...next[mIdx], name: e.target.value };
                              updateSections({ teamMembers: next });
                            }}
                            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                          />
                          <input
                            value={m.role}
                            placeholder="Role"
                            onChange={(e) => {
                              const next = [...sec.teamMembers];
                              next[mIdx] = { ...next[mIdx], role: e.target.value };
                              updateSections({ teamMembers: next });
                            }}
                            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                          />
                          <select
                            value={m.image}
                            onChange={(e) => {
                              const next = [...sec.teamMembers];
                              next[mIdx] = { ...next[mIdx], image: e.target.value };
                              updateSections({ teamMembers: next });
                            }}
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                          >
                            {SITE_IMAGE_PRESETS.map((img) => (
                              <option key={img.url} value={img.url}>
                                {img.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <input
                          value={m.imageAlt || ''}
                          placeholder={`Photo Alt Tag (defaults to "${m.name}")`}
                          onChange={(e) => {
                            const next = [...sec.teamMembers];
                            next[mIdx] = { ...next[mIdx], imageAlt: e.target.value };
                            updateSections({ teamMembers: next });
                          }}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                        />
                        <div className="flex items-start gap-2">
                          <textarea
                            rows={2}
                            value={m.bio}
                            onChange={(e) => {
                              const next = [...sec.teamMembers];
                              next[mIdx] = { ...next[mIdx], bio: e.target.value };
                              updateSections({ teamMembers: next });
                            }}
                            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateSections({
                                teamMembers: sec.teamMembers.filter((_, i) => i !== mIdx),
                              })
                            }
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        updateSections({
                          teamMembers: [
                            ...sec.teamMembers,
                            {
                              name: 'Dr. Name, OD',
                              role: 'Optometrist',
                              bio: 'Short biography...',
                              image: '/images/site/optometrist-team.jpg',
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005A8D]"
                    >
                      <Plus className="w-4 h-4" /> Add Team Member
                    </button>
                  </>
                )}

                {key === 'brands' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        value={sec.brandsEyebrow}
                        onChange={(e) => updateSections({ brandsEyebrow: e.target.value })}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                      <input
                        value={sec.brandsHeading}
                        onChange={(e) => updateSections({ brandsHeading: e.target.value })}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {sec.brandItems.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-center gap-2">
                          <input
                            value={b}
                            onChange={(e) => {
                              const next = [...sec.brandItems];
                              next[bIdx] = e.target.value;
                              updateSections({ brandItems: next });
                            }}
                            className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateSections({
                                brandItems: sec.brandItems.filter((_, i) => i !== bIdx),
                              })
                            }
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateSections({ brandItems: [...sec.brandItems, 'New Brand'] })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005A8D]"
                    >
                      <Plus className="w-4 h-4" /> Add Brand
                    </button>
                  </>
                )}

                {key === 'practice' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        value={sec.practiceEyebrow}
                        onChange={(e) => updateSections({ practiceEyebrow: e.target.value })}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                      <input
                        value={sec.practiceHeading}
                        onChange={(e) => updateSections({ practiceHeading: e.target.value })}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
                      />
                    </div>
                    {sec.practicePhotos.map((p, pIdx) => (
                      <div key={pIdx} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                        <input
                          value={p.src}
                          placeholder="Image URL"
                          onChange={(e) => {
                            const next = [...sec.practicePhotos];
                            next[pIdx] = { ...next[pIdx], src: e.target.value };
                            updateSections({ practicePhotos: next });
                          }}
                          className="md:col-span-6 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                        />
                        <input
                          value={p.alt}
                          placeholder="Caption"
                          onChange={(e) => {
                            const next = [...sec.practicePhotos];
                            next[pIdx] = { ...next[pIdx], alt: e.target.value };
                            updateSections({ practicePhotos: next });
                          }}
                          className="md:col-span-5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateSections({
                              practicePhotos: sec.practicePhotos.filter((_, i) => i !== pIdx),
                            })
                          }
                          className="md:col-span-1 justify-self-end p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        updateSections({
                          practicePhotos: [
                            ...sec.practicePhotos,
                            { src: '/images/site/eye-clinic.jpg', alt: 'Clinic photo' },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005A8D]"
                    >
                      <Plus className="w-4 h-4" /> Add Photo
                    </button>
                  </>
                )}

                {key === 'editorial' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                          Section Eyebrow
                        </label>
                        <input
                          value={sec.editorialEyebrow}
                          onChange={(e) => updateSections({ editorialEyebrow: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>
                      <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 pb-2">
                        <input
                          type="checkbox"
                          checked={sec.showVisitCard}
                          onChange={(e) => updateSections({ showVisitCard: e.target.checked })}
                        />
                        <span>Show &ldquo;Visit Clinic&rdquo; sidebar card</span>
                      </label>
                    </div>
                    <HtmlEditor
                      value={page.htmlContent || ''}
                      onChange={(html) => onChange({ ...page, htmlContent: html })}
                    />
                  </>
                )}

                {key === 'checklist' && (
                  <>
                    <input
                      value={sec.checklistEyebrow}
                      onChange={(e) => updateSections({ checklistEyebrow: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="text-xs font-bold text-slate-700">Left Column</div>
                        {sec.checklistLeft.map((item, cIdx) => (
                          <div key={cIdx} className="flex items-center gap-1.5">
                            <input
                              value={item}
                              onChange={(e) => {
                                const next = [...sec.checklistLeft];
                                next[cIdx] = e.target.value;
                                updateSections({ checklistLeft: next });
                              }}
                              className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateSections({
                                  checklistLeft: sec.checklistLeft.filter((_, i) => i !== cIdx),
                                })
                              }
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() =>
                            updateSections({ checklistLeft: [...sec.checklistLeft, 'New item'] })
                          }
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#005A8D]"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Left Item
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div className="text-xs font-bold text-slate-700">Right Column</div>
                        {sec.checklistRight.map((item, cIdx) => (
                          <div key={cIdx} className="flex items-center gap-1.5">
                            <input
                              value={item}
                              onChange={(e) => {
                                const next = [...sec.checklistRight];
                                next[cIdx] = e.target.value;
                                updateSections({ checklistRight: next });
                              }}
                              className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateSections({
                                  checklistRight: sec.checklistRight.filter((_, i) => i !== cIdx),
                                })
                              }
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() =>
                            updateSections({
                              checklistRight: [...sec.checklistRight, 'New item'],
                            })
                          }
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#005A8D]"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Right Item
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {key === 'expect' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        value={sec.expectEyebrow}
                        onChange={(e) => updateSections({ expectEyebrow: e.target.value })}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                      <input
                        value={sec.expectHeading}
                        onChange={(e) => updateSections({ expectHeading: e.target.value })}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
                      />
                    </div>
                    {sec.expectSteps.map((st, sIdx) => (
                      <div
                        key={sIdx}
                        className="grid grid-cols-1 md:grid-cols-12 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200 items-center"
                      >
                        <input
                          value={st.step}
                          onChange={(e) => {
                            const next = [...sec.expectSteps];
                            next[sIdx] = { ...next[sIdx], step: e.target.value };
                            updateSections({ expectSteps: next });
                          }}
                          className="md:col-span-2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold"
                        />
                        <input
                          value={st.title}
                          onChange={(e) => {
                            const next = [...sec.expectSteps];
                            next[sIdx] = { ...next[sIdx], title: e.target.value };
                            updateSections({ expectSteps: next });
                          }}
                          className="md:col-span-3 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                        />
                        <input
                          value={st.desc}
                          onChange={(e) => {
                            const next = [...sec.expectSteps];
                            next[sIdx] = { ...next[sIdx], desc: e.target.value };
                            updateSections({ expectSteps: next });
                          }}
                          className="md:col-span-6 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateSections({
                              expectSteps: sec.expectSteps.filter((_, i) => i !== sIdx),
                            })
                          }
                          className="md:col-span-1 justify-self-end p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        updateSections({
                          expectSteps: [
                            ...sec.expectSteps,
                            {
                              step: `0${sec.expectSteps.length + 1}`,
                              title: 'New Step',
                              desc: 'Description',
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#005A8D]"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Step
                    </button>
                  </>
                )}

                {key === 'faqs' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        value={sec.faqsEyebrow}
                        onChange={(e) => updateSections({ faqsEyebrow: e.target.value })}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                      <input
                        value={sec.faqsHeading}
                        onChange={(e) => updateSections({ faqsHeading: e.target.value })}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
                      />
                    </div>
                    {sec.faqs.map((faq, fIdx) => (
                      <div
                        key={fIdx}
                        className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            value={faq.question}
                            placeholder="Question"
                            onChange={(e) => {
                              const next = [...sec.faqs];
                              next[fIdx] = { ...next[fIdx], question: e.target.value };
                              updateSections({ faqs: next });
                            }}
                            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateSections({
                                faqs: sec.faqs.filter((_, i) => i !== fIdx),
                              })
                            }
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={faq.answer}
                          placeholder="Answer"
                          onChange={(e) => {
                            const next = [...sec.faqs];
                            next[fIdx] = { ...next[fIdx], answer: e.target.value };
                            updateSections({ faqs: next });
                          }}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        updateSections({
                          faqs: [...sec.faqs, { question: 'New Question?', answer: 'Answer...' }],
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005A8D]"
                    >
                      <Plus className="w-4 h-4" /> Add FAQ
                    </button>
                  </>
                )}

                {key === 'serving' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      value={sec.servingEyebrow}
                      placeholder="Eyebrow"
                      onChange={(e) => updateSections({ servingEyebrow: e.target.value })}
                      className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                    <input
                      value={sec.servingHeading}
                      placeholder="Heading"
                      onChange={(e) => updateSections({ servingHeading: e.target.value })}
                      className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
                    />
                    <textarea
                      rows={2}
                      value={sec.servingDescription}
                      placeholder="Description"
                      onChange={(e) => updateSections({ servingDescription: e.target.value })}
                      className="md:col-span-2 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                    <input
                      value={sec.servingCtaLabel}
                      placeholder="Button label"
                      onChange={(e) => updateSections({ servingCtaLabel: e.target.value })}
                      className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                    <input
                      value={sec.servingCtaHref}
                      placeholder="Button URL"
                      onChange={(e) => updateSections({ servingCtaHref: e.target.value })}
                      className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* WORDPRESS-STYLE "+ ADD BLOCK" INSERTER */}
      <div className="pt-1 space-y-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowInserter(!showInserter)}
            className="flex-1 py-3 px-4 rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#005A8D] hover:bg-[#F4F9FD] text-xs font-bold text-slate-600 hover:text-[#005A8D] flex items-center justify-center gap-2 transition"
          >
            <Plus className="w-4 h-4" />
            <span>
              {hiddenSections.length > 0
                ? `Add / Manage Section Blocks (${hiddenSections.length} hidden)`
                : 'Manage Page Section Blocks'}
            </span>
          </button>
          <button
            type="button"
            onClick={addCustomHtmlBlock}
            className="py-3 px-5 rounded-2xl border-2 border-dashed border-[#CE278F]/40 hover:border-[#CE278F] hover:bg-[#FDF2F8] text-xs font-bold text-[#CE278F] flex items-center justify-center gap-2 transition"
          >
            <Code className="w-4 h-4" />
            <span>+ Add Custom HTML Block</span>
          </button>
        </div>

        {showInserter && (
          <div className="bg-white rounded-2xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 shadow-sm">
            {DEFAULT_SECTION_ORDER.map((k) => {
              const meta = SECTION_META[k as BuiltinKey];
              const visible = isSectionVisible(k);
              const Icon = meta.icon;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    if (!visible) toggleSectionVisibility(k);
                    setActiveBlock(k);
                    setShowInserter(false);
                  }}
                  className={`flex items-start gap-3 p-3 rounded-xl border text-left transition ${
                    visible
                      ? 'bg-emerald-50/50 border-emerald-200'
                      : 'bg-slate-50 hover:bg-[#F4F9FD] border-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#CE278F] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      {meta.label}{' '}
                      {visible && <span className="text-[10px] text-emerald-700">(Active)</span>}
                    </div>
                    <div className="text-[11px] text-slate-500">{meta.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      {/* WordPress-Style Top Sticky Editor Bar */}
      <div className="sticky top-3 z-30 bg-white rounded-2xl border border-slate-200 px-5 py-3.5 shadow-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Pages</span>
          </button>
          <div>
            <div className="text-sm font-extrabold text-slate-900 leading-tight">
              {page.title || 'Untitled Page'}
            </div>
            <div className="text-[11px] font-mono text-slate-500">
              /{page.slug || 'new-page'}
            </div>
          </div>
        </div>

        {/* View Mode Switcher: Blocks | Split | Preview */}
        <div className="inline-flex items-center bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('blocks')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'blocks' ? 'bg-white text-[#005A8D] shadow-xs' : 'text-slate-600'
            }`}
          >
            <LayoutTemplate className="w-3.5 h-3.5" />
            <span>Blocks</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('split')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'split' ? 'bg-white text-[#005A8D] shadow-xs' : 'text-slate-600'
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            <span>Split Preview</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('preview')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'preview' ? 'bg-white text-[#005A8D] shadow-xs' : 'text-slate-600'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Full Preview</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {page.slug && (
            <Link
              href={`/${page.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:text-[#005A8D] hover:bg-slate-50"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live</span>
            </Link>
          )}
          <button
            type="button"
            onClick={resetToDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          {page.id && onDelete && (
            <button
              type="button"
              onClick={() => onDelete(page.id!)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          )}
          <button
            type="button"
            onClick={onSave}
            className="inline-flex items-center gap-1.5 bg-[#005A8D] hover:bg-[#062842] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm transition"
          >
            <Save className="w-4 h-4" />
            <span>Save &amp; Publish</span>
          </button>
        </div>
      </div>

      {/* MODE 1: FULL VISUAL PREVIEW */}
      {viewMode === 'preview' && (
        <PageLivePreview
          page={page}
          defaultFaqs={defaultFaqs}
          clinicAddress={clinicAddress}
          activeBlock={activeBlock}
          onSelectBlock={(k) => {
            setActiveBlock(k);
            setViewMode('split');
          }}
        />
      )}

      {/* MODE 2: SPLIT VIEW (BLOCKS + REAL-TIME VISUAL PREVIEW) */}
      {viewMode === 'split' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-6">{renderBlocksCanvas()}</div>
          <div className="xl:col-span-6 xl:sticky xl:top-24 max-h-[82vh] overflow-y-auto rounded-2xl">
            <PageLivePreview
              page={page}
              defaultFaqs={defaultFaqs}
              clinicAddress={clinicAddress}
              activeBlock={activeBlock}
              onSelectBlock={(k) => setActiveBlock(k)}
            />
          </div>
        </div>
      )}

      {/* MODE 3: WORDPRESS BLOCKS + DOCUMENT/SEO INSPECTOR */}
      {viewMode === 'blocks' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-8">{renderBlocksCanvas()}</div>

          <aside className="xl:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-2xs">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-2">
                Page Settings
              </h3>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Status</label>
                <select
                  value={page.status || 'published'}
                  onChange={(e) =>
                    onChange({ ...page, status: e.target.value as 'published' | 'draft' })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  <option value="published">Published (Live)</option>
                  <option value="draft">Draft (Hidden)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Category</label>
                <select
                  value={page.category || 'custom'}
                  onChange={(e) =>
                    onChange({ ...page, category: e.target.value as CmsPage['category'] })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  <option value="eye-exams">Eye Exams</option>
                  <option value="eyewear">Eyewear</option>
                  <option value="about">About Us</option>
                  <option value="custom">Custom Page</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">URL Slug</label>
                <input
                  type="text"
                  value={page.slug || ''}
                  onChange={(e) => onChange({ ...page, slug: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Hero Image Preview
                </label>
                {page.heroImage && (
                  <img
                    src={page.heroImage}
                    alt="Hero preview"
                    className="w-full h-28 object-cover rounded-xl border border-slate-200"
                  />
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5 shadow-2xs">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-2">
                On-Page SEO, Alt Tags &amp; Custom Scripts
              </h3>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-600">Meta Title</label>
                  <span className="text-[10px] font-mono text-slate-400">
                    {(page.metaTitle || '').length}/60
                  </span>
                </div>
                <input
                  type="text"
                  value={page.metaTitle || ''}
                  onChange={(e) => onChange({ ...page, metaTitle: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  placeholder={`${page.title || 'Page'} | Smart Opticals`}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-600">Meta Description</label>
                  <span className="text-[10px] font-mono text-slate-400">
                    {(page.metaDescription || '').length}/160
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={page.metaDescription || ''}
                  onChange={(e) => onChange({ ...page, metaDescription: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  placeholder="Compelling 120–160 character search description..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Focus / Meta Keywords
                </label>
                <input
                  type="text"
                  value={page.seo?.metaKeywords || ''}
                  onChange={(e) => updateSeo({ metaKeywords: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  placeholder="eye exam mississauga, optometrist, optical store"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Robots Indexing
                  </label>
                  <select
                    value={page.seo?.robots || 'index, follow'}
                    onChange={(e) =>
                      updateSeo({
                        robots: e.target.value as PageSeo['robots'],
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
                    Hero Image Alt Tag
                  </label>
                  <input
                    type="text"
                    value={page.seo?.heroImageAlt || ''}
                    onChange={(e) => updateSeo({ heroImageAlt: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
                    placeholder={page.title || 'Alt description'}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Canonical URL (Optional)
                </label>
                <input
                  type="text"
                  value={page.seo?.canonicalUrl || ''}
                  onChange={(e) => updateSeo({ canonicalUrl: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono"
                  placeholder={`https://www.smartopticals.ca/${page.slug || ''}`}
                />
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="text-[11px] font-bold uppercase text-slate-500">
                  Open Graph (Social Sharing)
                </div>
                <input
                  type="text"
                  value={page.seo?.ogTitle || ''}
                  onChange={(e) => updateSeo({ ogTitle: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs"
                  placeholder="OG Title (defaults to Meta Title)"
                />
                <input
                  type="text"
                  value={page.seo?.ogDescription || ''}
                  onChange={(e) => updateSeo({ ogDescription: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs"
                  placeholder="OG Description (defaults to Meta Description)"
                />
                <input
                  type="text"
                  value={page.seo?.ogImage || ''}
                  onChange={(e) => updateSeo({ ogImage: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-mono"
                  placeholder="OG Image URL (defaults to Hero Image)"
                />
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold uppercase text-slate-500">
                    Per-Page Custom Scripts / JSON-LD
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const schema = `<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "MedicalWebPage",\n  "name": "${(page.title || 'Service').replace(/"/g, '')}",\n  "description": "${(page.metaDescription || page.subtitle || '').replace(/"/g, '')}"\n}\n</script>`;
                      updateSeo({
                        customHeadScripts: page.seo?.customHeadScripts?.trim()
                          ? `${page.seo.customHeadScripts.trim()}\n\n${schema}`
                          : schema,
                      });
                    }}
                    className="text-[11px] font-bold text-[#005A8D] hover:underline"
                  >
                    + Insert JSON-LD
                  </button>
                </div>
                <textarea
                  rows={4}
                  spellCheck={false}
                  value={page.seo?.customHeadScripts || ''}
                  onChange={(e) => updateSeo({ customHeadScripts: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-slate-950 text-emerald-300 font-mono text-[11px] p-2.5"
                  placeholder='<script type="application/ld+json">...</script>'
                />
              </div>

              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 space-y-1">
                <div className="text-[10px] font-bold uppercase text-slate-400">
                  Google Snippet Preview
                </div>
                <div className="text-xs text-emerald-700 truncate">
                  smartopticals.ca/{page.slug || 'page'}
                </div>
                <div className="text-sm font-bold text-blue-700 truncate">
                  {page.metaTitle || `${page.title || 'Page'} | Smart Opticals`}
                </div>
                <div className="text-xs text-slate-600 line-clamp-2">
                  {page.metaDescription || page.subtitle || 'Page description preview...'}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2 shadow-2xs">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-2">
                Block Outline (Click to Jump)
              </h3>
              <button
                type="button"
                onClick={() => setActiveBlock('hero')}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeBlock === 'hero'
                    ? 'bg-[#EBF4FC] text-[#005A8D]'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Hero Banner
              </button>
              {sec.sectionOrder.map((k, idx) => {
                const visible = isSectionVisible(k);
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setActiveBlock(k)}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs transition ${
                      activeBlock === k
                        ? 'bg-[#FCE7F5] text-[#CE278F] font-bold'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="truncate">
                      {idx + 1}. {getBlockLabel(k)}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        visible ? 'bg-emerald-500' : 'bg-slate-300'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
