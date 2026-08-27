import React from 'react';
import { ServiceItem } from '../data/animaData';
import { X, Check, Clock, UserCheck, ArrowRight, ShieldCheck } from 'lucide-react';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectForBooking: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onSelectForBooking,
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B2A4A]/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div
        className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-gray-100 overflow-hidden my-8 relative animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1B2A4A] to-[#243B66] text-white p-6 md:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
            aria-label="Fermer la fenêtre"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3DBDBB]/20 text-[#3DBDBB] text-xs font-semibold uppercase tracking-wider mb-3">
            <span>{service.tag}</span>
          </div>

          <h3 className="font-serif text-2xl md:text-3xl text-white font-bold mb-3 pr-10">
            {service.title}
          </h3>

          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-200">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg">
              <Clock className="w-4 h-4 text-[#3DBDBB]" />
              Durée : {service.duration}
            </span>
            <span className="flex items-center gap-1.5 bg-[#3DBDBB] text-[#1B2A4A] font-bold px-3 py-1.5 rounded-lg">
              Tarif : {service.price}
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 max-h-[70vh] overflow-y-auto space-y-6 text-sm text-gray-700">
          {/* Target Audience pill */}
          <div className="p-3.5 rounded-xl bg-[#FAFAF7] border border-gray-200 text-xs text-gray-600 flex items-center justify-between">
            <span className="font-medium">
              <strong className="text-[#1B2A4A]">Public concerné :</strong> {service.audience}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EBF8F8] text-[#1B2A4A] border border-[#3DBDBB]/30">
              {service.category === 'dog' ? 'Chien' : service.category === 'cat' ? 'Chat' : 'Chien & Chat'}
            </span>
          </div>

          {/* Description */}
          <div>
            <h4 className="font-serif font-bold text-base text-[#1B2A4A] mb-2">Présentation détaillée</h4>
            <p className="leading-relaxed text-gray-600">{service.fullDesc}</p>
          </div>

          {/* Steps */}
          <div>
            <h4 className="font-serif font-bold text-base text-[#1B2A4A] mb-3">
              Déroulement étape par étape
            </h4>
            <div className="space-y-3">
              {service.steps.map((s) => (
                <div key={s.step} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <span className="w-6 h-6 rounded-full bg-[#1B2A4A] text-[#3DBDBB] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {s.step}
                  </span>
                  <div>
                    <strong className="text-[#1B2A4A] block text-xs md:text-sm">{s.title}</strong>
                    <span className="text-xs text-gray-600">{s.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Includes & Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-100">
              <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-teal-900 mb-3 flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#3DBDBB]" />
                Ce qui est compris :
              </h4>
              <ul className="space-y-2 text-xs text-gray-700">
                {service.includes.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#3DBDBB] font-bold">•</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-100">
              <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-amber-900 mb-3 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                Bénéfices pour vous :
              </h4>
              <ul className="space-y-2 text-xs text-gray-700">
                {service.benefits.map((ben, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>{ben}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Target Audience */}
          <div className="p-3.5 rounded-xl bg-[#FAFAF7] text-xs text-gray-600 flex items-center gap-2.5">
            <UserCheck className="w-4 h-4 text-[#3DBDBB] shrink-0" />
            <span>
              <strong>Pour qui ?</strong> {service.audience}
            </span>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-6 bg-gray-50 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-gray-500">
            {service.priceDetails || 'Déplacement inclus en Zone 1 (Meylan et agglomération 0-8km)'}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-200 transition cursor-pointer"
            >
              Fermer
            </button>
            <button
              onClick={() => {
                onSelectForBooking(service.title);
                onClose();
              }}
              className="px-6 py-2.5 rounded-xl bg-[#1B2A4A] hover:bg-[#3DBDBB] text-white text-xs font-bold uppercase tracking-wider transition flex items-center gap-2 shadow-md cursor-pointer"
            >
              <span>Réserver / Demander un créneau</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
