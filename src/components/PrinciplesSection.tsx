import React, { useState } from 'react';
import { WORK_PRINCIPLES, WorkPrinciple } from '../data/animaData';

export const PrinciplesSection: React.FC = () => {
  const [selectedPrinciple, setSelectedPrinciple] = useState<WorkPrinciple | null>(null);

  return (
    <section id="methodologie" className="py-24 bg-gradient-to-b from-[#1B2A4A] to-[#142038] text-white">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-5">
            Ma façon de travailler
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            9 principes fondateurs pour guider nos séances. Sans cris, sans contrainte et sans faux-semblants : une éducation vivante, respectueuse et ancrée dans la réalité.
          </p>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORK_PRINCIPLES.map((principle) => {
            const isSelected = selectedPrinciple?.id === principle.id;
            return (
              <div
                key={principle.id}
                onClick={() => setSelectedPrinciple(isSelected ? null : principle)}
                className={`p-7 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white/15 border-[#3DBDBB] shadow-lg ring-1 ring-[#3DBDBB]'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <h3 className="font-serif text-xl font-bold text-white mb-2">
                    {principle.title}
                  </h3>

                  <p className="text-xs font-medium text-[#3DBDBB] mb-3">
                    {principle.subtitle}
                  </p>

                  <p className="text-sm text-gray-300 leading-relaxed mb-4">
                    {principle.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-start gap-2 text-xs text-gray-400">
                  <span className="text-[#3DBDBB] font-bold shrink-0">•</span>
                  <span>
                    <strong className="text-gray-300">En pratique :</strong> {principle.inPractice}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-white/5 border border-white/10 text-center max-w-3xl mx-auto flex flex-col items-center">
          <p className="font-serif italic text-lg md:text-xl text-gray-200 mb-4">
            « Le changement durable ne s’impose pas, il se co-construit à votre rythme. »
          </p>
          <div className="flex items-center gap-3 text-xs text-[#3DBDBB] font-semibold">
            <span>Certifications reconnues RS7006 &amp; ACACED</span>
            <span>•</span>
            <span>Méthodes éthiques positives</span>
          </div>
        </div>
      </div>
    </section>
  );
};

