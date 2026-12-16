'use client';

import React, { useState, useRef } from 'react';
import { Code2, Eye, Trash2, Heading2, Heading3, Bold, List, Link2, Image as ImageIcon } from 'lucide-react';

interface HtmlEditorProps {
  value: string;
  onChange: (html: string) => void;
  minHeight?: string;
}

export default function HtmlEditor({ value, onChange, minHeight = '280px' }: HtmlEditorProps) {
  const [mode, setMode] = useState<'code' | 'preview'>('code');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insertSnippet = (before: string, after = '', placeholder = 'text') => {
    const el = textareaRef.current;
    if (!el) {
      onChange(value + before + placeholder + after);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end) || placeholder;
    const next = value.slice(0, start) + before + selected + after + value.slice(end);
    onChange(next);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + before.length, start + before.length + selected.length);
    }, 0);
  };

  return (
    <div className="border border-slate-300 rounded-xl overflow-hidden bg-white">
      {/* Toolbar */}
      <div className="bg-slate-50 border-b border-slate-200 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => insertSnippet('<h2>', '</h2>\n', 'Section Heading')}
            title="Insert H2 Heading"
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700"
          >
            <Heading2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => insertSnippet('<h3>', '</h3>\n', 'Subheading')}
            title="Insert H3 Subheading"
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700"
          >
            <Heading3 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => insertSnippet('<strong>', '</strong>', 'bold text')}
            title="Bold"
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              insertSnippet('<ul>\n  <li>', '</li>\n  <li>Second item</li>\n</ul>\n', 'First item')
            }
            title="Insert Bullet List"
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => insertSnippet('<a href="/book-appointment">', '</a>', 'Book Appointment')}
            title="Insert Link"
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700"
          >
            <Link2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              insertSnippet(
                '<img src="/images/gallery/gallery-01.jpg" alt="Smart Opticals" />\n',
                '',
                ''
              )
            }
            title="Insert Image"
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700"
          >
            <ImageIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (confirm('Clear all HTML content in this editor?')) onChange('');
            }}
            title="Delete / Clear HTML Content"
            className="p-1.5 rounded hover:bg-red-100 text-red-600 ml-1"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center bg-slate-200/80 p-0.5 rounded-lg text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode('code')}
            className={`px-2.5 py-1 rounded-md inline-flex items-center gap-1 transition ${
              mode === 'code' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            HTML Code
          </button>
          <button
            type="button"
            onClick={() => setMode('preview')}
            className={`px-2.5 py-1 rounded-md inline-flex items-center gap-1 transition ${
              mode === 'preview' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Live Preview
          </button>
        </div>
      </div>

      {/* Editor Body */}
      {mode === 'code' ? (
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{ minHeight }}
          className="w-full p-4 font-mono text-xs sm:text-sm text-slate-800 bg-white focus:outline-none resize-y"
          placeholder="<h2>Heading</h2><p>Write or paste HTML content here...</p>"
        />
      ) : (
        <div
          style={{ minHeight }}
          className="p-6 bg-white cms-prose overflow-y-auto"
          dangerouslySetInnerHTML={{
            __html: value || '<p class="text-slate-400 italic">No HTML content yet.</p>',
          }}
        />
      )}
    </div>
  );
}
