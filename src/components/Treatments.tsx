import React, { useState } from 'react';
import { img, treatmentCategories, type TreatmentCategory } from '../data/clinicData';
import { Arrow, Reveal, SectionLabel } from './ui';

const src = (image: string, w: number) => (image.startsWith('/') ? image : img(image, w));

function BookLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-1.5 border-b border-ink/30 pb-0.5 text-[14px] font-medium transition-colors hover:border-forest hover:text-forest"
    >
      {label} <Arrow className="h-3.5 w-3.5" />
    </button>
  );
}

function ListPanel({ cat, onBook }: { cat: TreatmentCategory; onBook: (topic: string) => void }) {
  return (
    <div className="grid grid-cols-12 gap-x-5 gap-y-10">
      <div className="col-span-12 lg:col-span-5">
        <div className="aspect-[16/10] overflow-hidden rounded-[18px] bg-bone lg:sticky lg:top-28 lg:aspect-[4/5]">
          <img src={src(cat.image, 1200)} alt={cat.imageAlt} loading="lazy" className="h-full w-full object-cover" />
        </div>
      </div>
      <ol className="col-span-12 border-t border-ink lg:col-span-6 lg:col-start-7">
        {cat.items.map((t, i) => (
          <li key={t.name} className="grid grid-cols-[2rem_1fr] gap-x-4 border-b border-ink/12 py-7 md:grid-cols-[3rem_1fr]">
            <span className="eyebrow pt-2 text-ink-soft">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 className="display text-[1.6rem] md:text-[2rem]">{t.name}</h3>
              <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-ink-soft">{t.description}</p>
              <div className="mt-4">
                <BookLink label="Book this" onClick={() => onBook(`${cat.title} — ${t.name}`)} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function GridPanel({ cat, onBook }: { cat: TreatmentCategory; onBook: (topic: string) => void }) {
  const withImage = cat.items.filter((t) => t.image);
  const without = cat.items.filter((t) => !t.image);
  return (
    <>
      <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {withImage.map((t) => (
          <li key={t.name}>
            <button type="button" onClick={() => onBook(`${cat.title} — ${t.name}`)} className="group block w-full text-left">
              <div className="aspect-[11/10] overflow-hidden rounded-[18px] bg-bone">
                <img
                  src={src(t.image!, 900)}
                  alt={t.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="display text-[1.6rem]">{t.name}</h3>
                <span className="text-[13px] font-medium text-forest opacity-0 transition-opacity group-hover:opacity-100">Book →</span>
              </div>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{t.description}</p>
            </button>
          </li>
        ))}
      </ul>
      {without.map((t) => (
        <div key={t.name} className="mt-12 flex flex-col gap-5 rounded-[18px] bg-bone p-7 md:flex-row md:items-center md:justify-between md:p-9">
          <div className="max-w-2xl">
            <h3 className="display text-[1.8rem]">{t.name}</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{t.description}</p>
          </div>
          <div className="shrink-0">
            <BookLink label="Book this" onClick={() => onBook(`${cat.title} — ${t.name}`)} />
          </div>
        </div>
      ))}
      {cat.note && (
        <p className="mt-8 flex items-center gap-3 text-[15px] text-ink-soft">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-leaf" aria-hidden="true" />
          {cat.note}
        </p>
      )}
    </>
  );
}

export function Treatments({ onBook }: { onBook: (topic: string) => void }) {
  const [active, setActive] = useState(0);
  const cat = treatmentCategories[active];

  return (
    <section id="treatments" className="pt-28 md:pt-40" aria-labelledby="treatments-title">
      <div className="container-x">
        <div className="grid grid-cols-12 gap-x-5 gap-y-8">
          <div className="col-span-12 lg:col-span-3">
            <SectionLabel index="03">Treatments</SectionLabel>
          </div>
          <Reveal className="col-span-12 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:col-span-9">
            <h2 id="treatments-title" className="display text-[clamp(2.3rem,4.6vw,4.25rem)]">
              What we <em>offer</em>
            </h2>
            <p className="max-w-xs text-ink-soft leading-relaxed">
              Modern aesthetic treatments and classical Ayurveda, under one roof. Not sure where to start? Book a
              consultation.
            </p>
          </Reveal>
        </div>

        <div
          role="tablist"
          aria-label="Treatment categories"
          className="-mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:mt-16 md:px-0 [scrollbar-width:none]"
        >
          {treatmentCategories.map((c, i) => {
            const on = i === active;
            return (
              <button
                key={c.id}
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={on}
                aria-controls={`panel-${c.id}`}
                onClick={() => setActive(i)}
                className={`flex shrink-0 items-center gap-2.5 rounded-full border px-5 py-3 text-[15px] font-medium transition-colors ${
                  on ? 'border-ink bg-ink text-white' : 'border-ink/15 text-ink hover:border-ink'
                }`}
              >
                {c.title}
                <span className={`rounded-full px-2 py-0.5 text-[12px] ${on ? 'bg-white/15' : 'bg-bone text-ink-soft'}`}>{c.items.length}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-5 text-[15px] text-ink-soft">{cat.summary}</p>

        <div key={cat.id} id={`panel-${cat.id}`} role="tabpanel" aria-labelledby={`tab-${cat.id}`} className="anim-fade-up mt-10 md:mt-14">
          {cat.id === 'ayurveda' ? <GridPanel cat={cat} onBook={onBook} /> : <ListPanel cat={cat} onBook={onBook} />}
        </div>
      </div>
    </section>
  );
}
