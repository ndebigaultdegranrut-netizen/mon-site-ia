import React, { useState } from 'react';
import { SERVICES_DATA, ServiceItem } from '../data/animaData';
import { Clock, ArrowRight, Check } from 'lucide-react';

interface ServicesSectionProps {
  onOpenServiceModal: (service: ServiceItem) => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenServiceModal,
  onBookService,
}) => {
  const [filter, setFilter] = useState<'all' | 'dog' | 'cat' | 'sitting' | 'walk'>('all');

  const filteredServices = SERVICES_DATA.filter((s) => {
    if (filter === 'all') return true;
    if (filter === 'dog') return s.category === 'dog';
    if (filter === 'cat') return s.category === 'cat';
    if (filter === 'sitting') return s.category === 'sitting';
    if (filter === 'walk') return s.category === 'walk';
    return true;
  });

  return (
    <section id="prestations" className="py-24 px-6 bg-[#FAFAF7]">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-[#1B2A4A] mb-5">
            Mes Services &amp; Prestations
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Une approche respectueuse et éthique, adaptée aux spécificités de chaque animal et au rythme de votre foyer.
          </p>
        </div>

        {/* Filter Pills - Clean text, no emoji heads */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-14">
          {[
            { id: 'all', label: 'Tous les services' },
            { id: 'dog', label: 'Éducation Canine & Chiot' },
            { id: 'cat', label: 'Comportement Félin' },
            { id: 'sitting', label: 'Pet-Sitting à Domicile' },
            { id: 'walk', label: 'Promenades Dog-Walking' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                filter === btn.id
                  ? 'bg-[#1B2A4A] text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className={`bg-white rounded-2xl p-7 shadow-xs hover:shadow-xl transition-all duration-300 border flex flex-col justify-between group ${
                service.highlight ? 'border-[#3DBDBB]/40 ring-2 ring-[#3DBDBB]/20' : 'border-gray-200/80'
              }`}
            >
              <div>
                {/* Header card with clean category tag */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-teal-50 text-[#1B2A4A] border border-teal-200/60">
                    {service.tag}
                  </span>

                  <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-gray-100">
                    {service.category === 'dog' && 'Chien'}
                    {service.category === 'cat' && 'Chat'}
                    {service.category === 'sitting' && 'Chien & Chat'}
                    {service.category === 'walk' && 'Chien'}
                  </span>
                </div>

                <h3 className="font-serif text-xl md:text-2xl text-[#1B2A4A] font-bold mb-3 group-hover:text-[#3DBDBB] transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.shortDesc}
                </p>

                {/* Key features bullets */}
                <ul className="space-y-2 mb-6 text-xs text-gray-600 border-t border-gray-100 pt-4">
                  {service.includes.slice(0, 2).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#3DBDBB] shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {/* Duration & Price line */}
                <div className="flex items-center justify-between py-3 px-4 rounded-xl bg-[#FAFAF7] border border-gray-100 mb-5">
                  <span className="text-xs text-gray-500 flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#3DBDBB]" />
                    {service.duration}
                  </span>
                  <span className="font-serif font-bold text-lg text-[#1B2A4A]">
                    {service.price}
                  </span>
                </div>

                {/* Action buttons */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => onOpenServiceModal(service)}
                    className="w-full py-2.5 px-3 rounded-xl border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition cursor-pointer text-center"
                  >
                    Détails &amp; Étapes
                  </button>
                  <button
                    onClick={() => onBookService(service.title)}
                    className="w-full py-2.5 px-3 rounded-xl bg-[#1B2A4A] hover:bg-[#3DBDBB] text-white text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Réserver</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

