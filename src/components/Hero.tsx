import React from 'react';
import { 
  Award, 
  ArrowRight, 
  ShieldCheck,
  Heart
} from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section id="accueil" className="pt-32 pb-20 md:pt-40 md:pb-28 px-6 bg-gradient-to-b from-[#FAFAF7] via-white to-[#FAFAF7] relative overflow-hidden">
      {/* Subtle organic background lights */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-[#3DBDBB]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-5xl text-center relative z-10">
        {/* H1 & Subtitle */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#1B2A4A] font-bold tracking-tight mb-4 leading-tight">
          Accompagner le lien, <br className="hidden sm:inline" />
          <span className="text-[#3DBDBB] italic">guider le pas.</span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-[#1B2A4A] font-medium mb-5 max-w-3xl mx-auto">
          Éducatrice Comportementaliste Chien &amp; Chat
        </p>

        <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-600 leading-relaxed mb-10">
          Une approche scientifique, éthique et bienveillante pour construire une relation complice et apaisée avec votre compagnon. Interventions à domicile, éducation positive, promenades &amp; pet-sitting.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14">
          <a
            href="#prestations"
            className="w-full sm:w-auto px-8 py-4 bg-[#1B2A4A] text-white text-base font-semibold rounded-2xl shadow-md hover:bg-[#3DBDBB] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Découvrir mes prestations</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#tarifs"
            className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-[#1B2A4A] text-[#1B2A4A] text-base font-semibold rounded-2xl hover:bg-[#1B2A4A] hover:text-white transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <span>Tarifs &amp; Simulateur</span>
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto px-6 py-4 text-gray-700 hover:text-[#1B2A4A] text-sm font-semibold transition flex items-center justify-center gap-1.5"
          >
            <span>Prendre contact</span>
            <span>→</span>
          </a>
        </div>

        {/* Credentials strip */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-gray-200/80 shadow-xs max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Certifications */}
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#3DBDBB] flex items-center justify-center shrink-0 border border-teal-100">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-xs font-bold text-[#1B2A4A] block">RS7006 &amp; ACACED</strong>
                <span className="text-[11px] text-gray-500">Certifications officielles reconnues</span>
              </div>
            </div>

            {/* In home */}
            <div className="flex items-center gap-3 text-left border-y md:border-y-0 md:border-x border-gray-200/80 py-3 md:py-0 md:px-4">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-100">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-xs font-bold text-[#1B2A4A] block">Assurance RC Pro Hiscox</strong>
                <span className="text-[11px] text-gray-500">Contrat N° HSXIN320080064A</span>
              </div>
            </div>

            {/* Psychologue */}
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#1B2A4A] flex items-center justify-center shrink-0 border border-teal-100">
                <Heart className="w-5 h-5 text-[#3DBDBB]" />
              </div>
              <div>
                <strong className="text-xs font-bold text-[#1B2A4A] block">Écoute &amp; Bienveillance</strong>
                <span className="text-[11px] text-gray-500">Ancienne psychologue clinicienne</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

