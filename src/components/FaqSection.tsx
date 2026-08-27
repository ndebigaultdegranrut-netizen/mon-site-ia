import React, { useState } from 'react';
import { FAQ_DATA, FaqItem } from '../data/animaData';
import { ChevronDown, HelpCircle, Search, MessageSquare } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>('faq-1');
  const [search, setSearch] = useState('');

  const filteredFaqs = FAQ_DATA.filter(
    (f) =>
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFaq = (id: string) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 px-6 bg-white">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-serif text-3xl md:text-5xl text-[#1B2A4A] mb-4">
            Foire Aux Questions
          </h2>
          <p className="text-gray-600 text-base">
            Toutes les réponses pour préparer sereinement notre première rencontre.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative mb-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Rechercher une question (bilan, chat, chiot, tarifs, zone...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-[#FAFAF7] text-sm focus:bg-white focus:ring-2 focus:ring-[#3DBDBB] outline-none transition shadow-xs"
          />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = activeId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#3DBDBB] bg-[#FAFAF7] shadow-xs'
                    : 'border-gray-200/80 bg-white hover:border-gray-300'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg md:text-xl font-bold text-[#1B2A4A]">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-[#1B2A4A] text-white rotate-180'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm md:text-base text-gray-600 leading-relaxed border-t border-gray-100">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Question not listed CTA */}
        <div className="mt-12 p-6 rounded-2xl bg-[#FAFAF7] border border-gray-200 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-serif font-bold text-[#1B2A4A] text-base">Vous avez une question spécifique ?</h4>
            <p className="text-xs text-gray-500">Je réponds personnellement avec plaisir sous 24h.</p>
          </div>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-xl bg-[#1B2A4A] hover:bg-[#3DBDBB] text-white text-xs font-bold uppercase tracking-wider transition shrink-0"
          >
            Poser ma question
          </a>
        </div>
      </div>
    </section>
  );
};
