import { Award, Handshake, Ship, Sprout } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { CORE_VALUES } from '../data/siteContent.js';

const ICONS = { quality: Award, trust: Handshake, supply: Ship, agronomy: Sprout };

export default function CoreValues({ tone = 'white' }) {
  return (
    <section className={`section-y ${tone === 'white' ? 'bg-white' : 'bg-ivory'}`}>
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading eyebrow="Our Core Values" title="The principles behind every shipment." className="lg:col-span-7" />
        </div>

        <div className="mt-16 grid border-t border-l border-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((v, i) => {
            const Icon = ICONS[v.key];
            return (
              <Reveal
                key={v.key}
                delay={i * 90}
                className="border-r border-b border-charcoal/10"
              >
                <div className="group relative flex h-full flex-col p-8 transition-colors duration-500 hover:bg-charcoal md:p-9 xl:p-10">
                  <div className="flex items-center">
                    <Icon className="h-7 w-7 text-gold" strokeWidth={1.1} />
                  </div>
                  <h3 className="mt-12 text-[1.5rem] leading-[1.2] transition-colors duration-500 group-hover:text-white sm:min-h-[2.4em] md:mt-14 xl:text-[1.6875rem]">
                    {v.title}
                  </h3>
                  <p className="mt-5 text-[14px] leading-7 text-charcoal/65 transition-colors duration-500 group-hover:text-white/75">
                    {v.text}
                  </p>
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gold transition-all duration-700 group-hover:w-full" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
