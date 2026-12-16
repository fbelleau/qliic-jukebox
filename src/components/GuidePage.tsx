import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { TranslationPack } from '../i18n/translations';

interface GuidePageProps {
  t: TranslationPack;
}

export function GuidePage({ t }: GuidePageProps) {
  const [openHints, setOpenHints] = useState<Record<number, boolean>>({});

  const toggleHint = (idx: number) => {
    setOpenHints((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="space-y-8">
      {/* Page Intro */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          {t.guide.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-3xl">
          {t.guide.subtitle}
        </p>
      </section>

      {/* Objectives & Competencies (2 balanced columns) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
            {t.guide.objectivesTitle}
          </h2>
          <ol className="mt-4 space-y-3 text-sm text-slate-700 leading-relaxed">
            {t.guide.objectives.map((obj, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="font-mono text-xs font-bold text-teal-800 pt-0.5 tabular-nums">
                  0{idx + 1}.
                </span>
                <span>{obj}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
            {t.guide.competenciesTitle}
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-700 leading-relaxed">
            {t.guide.competencies.map((comp, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="font-mono text-xs font-bold text-slate-400 pt-0.5">
                  —
                </span>
                <span>{comp}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Key Concepts: Electronics + Algorithms */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 pb-4 border-b border-slate-100">
          {t.guide.conceptsTitle}
        </h2>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Electronics */}
          <div>
            <h3 className="text-sm font-bold text-teal-800 mb-3">
              {t.guide.electronicsHeading}
            </h3>
            <div className="space-y-4">
              {t.guide.electronicsConcepts.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                >
                  <h4 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Algorithms */}
          <div>
            <h3 className="text-sm font-bold text-rose-800 mb-3">
              {t.guide.algorithmsHeading}
            </h3>
            <div className="space-y-4">
              {t.guide.algorithmsConcepts.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                >
                  <h4 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Progressive Challenges */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 pb-4 border-b border-slate-100">
          {t.guide.challengesTitle}
        </h2>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {t.guide.challenges.map((challenge, idx) => (
            <article
              key={idx}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-teal-800">
                  {challenge.level}
                </p>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  {challenge.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {challenge.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Classroom Investigation Questions with Expandable Hints */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="pb-4 border-b border-slate-100">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            {t.guide.questionsTitle}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {t.guide.questionsSubtitle}
          </p>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {t.guide.questions.map((q, idx) => {
            const isOpen = Boolean(openHints[idx]);
            return (
              <div key={idx} className="py-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                    <span className="font-mono text-teal-800 me-2 tabular-nums">
                      Q{idx + 1}.
                    </span>
                    {q.question}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleHint(idx)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 hover:text-teal-900 whitespace-nowrap shrink-0 cursor-pointer self-start"
                  >
                    <span>
                      {isOpen ? t.actions.hideHint : t.actions.showHint}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {isOpen && (
                  <p className="mt-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 text-sm text-slate-700 leading-relaxed">
                    {q.hint}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
