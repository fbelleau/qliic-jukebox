import { Check, Copy, Download, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { MICROBLOCKS_OPEN_URL, UBP_FILENAME } from '../data/hardware';
import { SVG_LABELS } from '../i18n/svgLabels';
import { Lang, TranslationPack } from '../i18n/translations';

interface UbpCodePanelProps {
  ubpCode: string;
  lang: Lang;
  t: TranslationPack;
}

function highlightUbpLine(line: string): React.ReactNode {
  const trimmed = line.trim();
  if (!trimmed) return '\u00A0';

  // Module / metadata headers
  if (
    /^(module|author|version|description|variables|depends|spec|script)\b/.test(
      trimmed
    )
  ) {
    const firstSpace = line.indexOf(' ');
    if (firstSpace === -1) {
      return <span className="text-sky-300 font-semibold">{line}</span>;
    }
    const kw = line.slice(0, firstSpace);
    const rest = line.slice(firstSpace);
    return (
      <>
        <span className="text-sky-300 font-semibold">{kw}</span>
        <span className="text-slate-200">{tokenizeRest(rest)}</span>
      </>
    );
  }

  return tokenizeRest(line);
}

function tokenizeRest(text: string): React.ReactNode {
  const regex =
    /('[^']*')|\b(whenStarted|forever|if|else|to|return|repeatUntil|repeat|waitMillis|local|not|and|or|true|false)\b|\b(digitalReadOp|analogReadOp)\b|\b(\d+)\b/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    if (match[1]) {
      nodes.push(
        <span key={keyIdx++} className="text-emerald-300">
          {match[1]}
        </span>
      );
    } else if (match[2]) {
      nodes.push(
        <span key={keyIdx++} className="text-amber-300 font-semibold">
          {match[2]}
        </span>
      );
    } else if (match[3]) {
      nodes.push(
        <span key={keyIdx++} className="text-cyan-300 font-semibold">
          {match[3]}
        </span>
      );
    } else if (match[4]) {
      nodes.push(
        <span key={keyIdx++} className="text-orange-300">
          {match[4]}
        </span>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function UbpCodePanel({ ubpCode, lang, t }: UbpCodePanelProps) {
  const [copied, setCopied] = useState(false);

  // Show the main module cleanly in preview, while copying/downloading the full self-contained .ubp
  const mainModuleEnd = ubpCode.indexOf('\n\nmodule Ringtone');
  const displayCode =
    mainModuleEnd > 0
      ? `${ubpCode.slice(0, mainModuleEnd)}\n\n${SVG_LABELS[lang].ubpIncludedNote}`
      : ubpCode;

  const lines = displayCode.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ubpCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback textarea copy
      const el = document.createElement('textarea');
      el.value = ubpCode;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([ubpCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = UBP_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            {t.ubp.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{t.ubp.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4 text-teal-700" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copied ? t.actions.copied : t.actions.copyCode}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{t.actions.downloadUbp}</span>
          </button>

          <a
            href={MICROBLOCKS_OPEN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
          >
            <span>{t.actions.openMicroBlocks}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Syntax-Highlighted .ubp Code Block */}
      <div
        dir="ltr"
        className="mt-4 bg-[#0F172A] rounded-xl border border-slate-800 overflow-hidden"
      >
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs font-mono text-slate-400">
          <span>{UBP_FILENAME}</span>
          <span>MicroBlocks UBP · UTF-8</span>
        </div>
        <pre className="p-4 text-xs sm:text-[13px] leading-6 overflow-x-auto max-h-[380px] overflow-y-auto text-slate-100 font-mono">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="flex gap-4">
                <span className="w-7 text-right text-slate-500 select-none shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <span className="whitespace-pre">{highlightUbpLine(line)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* 3-Step Import Guide */}
      <div className="mt-5 pt-5 border-t border-slate-100">
        <h3 className="text-sm font-bold text-slate-900 mb-3">
          {t.ubp.importGuideTitle}
        </h3>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.ubp.importSteps.map((step, index) => (
            <li
              key={index}
              className="flex gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200/70"
            >
              <span className="w-6 h-6 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                {index + 1}
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
