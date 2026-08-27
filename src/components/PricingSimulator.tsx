import React, { useState, useMemo } from 'react';
import { COMMUNE_LIST, CommuneInfo } from '../data/animaData';
import { 
  Calculator, 
  Check, 
  Sparkles, 
  GraduationCap, 
  ArrowRight, 
  MapPin, 
  Clock, 
  Info,
  BadgePercent,
  CalendarDays
} from 'lucide-react';

interface PricingSimulatorProps {
  onApplyEstimate: (data: {
    serviceName: string;
    commune: string;
    totalPrice: number;
    details: string;
  }) => void;
}

export const PricingSimulator: React.FC<PricingSimulatorProps> = ({ onApplyEstimate }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'education' | 'promenade' | 'sitting'>('all');

  // Simulator state
  const [simServiceType, setSimServiceType] = useState<string>('bilan-pack5');
  const [selectedCommuneName, setSelectedCommuneName] = useState<string>('Meylan');
  const [customDays, setCustomDays] = useState<number>(5);
  const [visitsPerDay, setVisitsPerDay] = useState<number>(1);
  const [walksCount, setWalksCount] = useState<number>(5);
  const [isStudent, setIsStudent] = useState<boolean>(false);
  const [appliedToast, setAppliedToast] = useState<boolean>(false);

  const selectedCommune: CommuneInfo = useMemo(() => {
    return COMMUNE_LIST.find((c) => c.name === selectedCommuneName) || COMMUNE_LIST[0];
  }, [selectedCommuneName]);

  const travelFeePerTrip = useMemo(() => {
    if (selectedCommune.zone === 1) return 0;
    if (selectedCommune.zone === 2) return 5;
    return 10; // Zone 3 estimate base
  }, [selectedCommune]);

  const calculatedEstimate = useMemo(() => {
    let basePrice = 0;
    let serviceLabel = '';
    let tripCount = 1;
    let eligibleForDiscount = true;
    let descriptionDetail = '';

    switch (simServiceType) {
      case 'bilan-seul':
        basePrice = 75;
        serviceLabel = 'Bilan Éducatif & Comportemental (1h30-2h)';
        tripCount = 1;
        eligibleForDiscount = true;
        descriptionDetail = 'Bilan complet à domicile + Compte-rendu écrit remis sous 48h';
        break;

      case 'bilan-pack5':
        basePrice = 75 + 250; // 325
        serviceLabel = 'Bilan (75€) + Pack 5 Séances d’Éducation Canine (250€)';
        tripCount = 6;
        eligibleForDiscount = false; // Packs are already discounted
        descriptionDetail = 'Accompagnement complet : 1 bilan approfondi + 5 séances pratiques individuelles';
        break;

      case 'bilan-pack10':
        basePrice = 75 + 480; // 555
        serviceLabel = 'Bilan (75€) + Pack 10 Séances d’Éducation Canine (480€)';
        tripCount = 11;
        eligibleForDiscount = false;
        descriptionDetail = 'Programme de transformation complète et consolidation durable';
        break;

      case 'seance-seule':
        basePrice = 55;
        serviceLabel = 'Séance Individuelle d’Éducation Canine (1h)';
        tripCount = 1;
        eligibleForDiscount = true;
        descriptionDetail = 'Séance de travail pratique ciblée à domicile ou en extérieur';
        break;

      case 'ecole-chiot':
        basePrice = 55;
        serviceLabel = 'École du Chiot (8-16 semaines) - 1 séance (1h)';
        tripCount = 1;
        eligibleForDiscount = true;
        descriptionDetail = 'Socialisation, propreté, gestion des nuits et bases du rappel';
        break;

      case 'suivi-felin':
        basePrice = 60;
        serviceLabel = 'Suivi Comportemental Félin (1h - 1h30)';
        tripCount = 1;
        eligibleForDiscount = true;
        descriptionDetail = 'Audit territorial, malpropreté, stress, cohabitation + compte-rendu';
        break;

      case 'promenade-unitaire':
        basePrice = 20 * walksCount;
        serviceLabel = `${walksCount} Promenade(s) Standard Individuelle(s) (1h)`;
        tripCount = walksCount;
        eligibleForDiscount = true;
        descriptionDetail = `${walksCount} balade(s) bienveillante(s) d’une heure au grand air`;
        break;

      case 'forfait-promenades':
        basePrice = 180;
        serviceLabel = 'Forfait 10 Promenades Standard d’1h (18€/balade)';
        tripCount = 10;
        eligibleForDiscount = false;
        descriptionDetail = 'Forfait économique de 10 balades d’1h avec suivi photo';
        break;

      case 'sitting-chat-1h':
        basePrice = 20 * customDays * visitsPerDay;
        serviceLabel = `Pet-Sitting Chat - ${customDays} jour(s) (${visitsPerDay} passage/j de 1h)`;
        tripCount = customDays * visitsPerDay;
        eligibleForDiscount = true;
        descriptionDetail = `Garde à votre domicile : repas, litière, jeux, câlins et photos (${customDays}j x ${visitsPerDay}v/j)`;
        break;

      case 'sitting-chat-1h30':
        basePrice = 28 * customDays * visitsPerDay;
        serviceLabel = `Pet-Sitting Chat Confort - ${customDays} jour(s) (${visitsPerDay} passage/j de 1h30)`;
        tripCount = customDays * visitsPerDay;
        eligibleForDiscount = true;
        descriptionDetail = `Présence renforcée : soins, brossage, enrichissement et présence prolongée`;
        break;

      case 'sitting-chien-1h':
        basePrice = 24 * customDays * visitsPerDay;
        serviceLabel = `Pet-Sitting Chien - ${customDays} jour(s) (${visitsPerDay} passage/j de 1h)`;
        tripCount = customDays * visitsPerDay;
        eligibleForDiscount = true;
        descriptionDetail = `Visites attentionnées à domicile avec sortie hygiénique et stimulation`;
        break;

      default:
        basePrice = 75;
        serviceLabel = 'Bilan Éducatif';
        tripCount = 1;
        eligibleForDiscount = true;
        descriptionDetail = 'Bilan à domicile';
    }

    const discountAmount = isStudent && eligibleForDiscount ? Math.round(basePrice * 0.1) : 0;
    const totalTravelFee = travelFeePerTrip * tripCount;
    const finalTotal = basePrice - discountAmount + totalTravelFee;

    return {
      serviceLabel,
      basePrice,
      tripCount,
      travelFeePerTrip,
      totalTravelFee,
      discountAmount,
      finalTotal,
      eligibleForDiscount,
      descriptionDetail,
    };
  }, [simServiceType, selectedCommune, customDays, visitsPerDay, walksCount, isStudent, travelFeePerTrip]);

  const handleTransferToContact = () => {
    onApplyEstimate({
      serviceName: calculatedEstimate.serviceLabel,
      commune: `${selectedCommune.name} (${selectedCommune.postalCode})`,
      totalPrice: calculatedEstimate.finalTotal,
      details: `${calculatedEstimate.descriptionDetail}. Estimation : ${calculatedEstimate.finalTotal} € (dont frais de zone : ${calculatedEstimate.totalTravelFee} €)${isStudent ? ' avec remise étudiante -10%' : ''}.`,
    });
    setAppliedToast(true);
    setTimeout(() => {
      setAppliedToast(false);
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 600);
  };

  return (
    <section id="tarifs" className="py-24 bg-gradient-to-b from-white to-[#FAFAF7] border-y border-gray-200/60">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-[#1B2A4A] mb-5">
            Tarifs clairs &amp; Simulateur sur-mesure
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Toutes les prestations incluent un travail d’analyse bienveillant et éthique. Consultez les grilles tarifaires ou estimez instantanément votre budget avec notre simulateur interactif.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'Toutes les formules' },
            { id: 'education', label: 'Éducation & Comportement' },
            { id: 'promenade', label: 'Promenades' },
            { id: 'sitting', label: 'Pet-Sitting' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#1B2A4A] text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {/* Card 1: Bilan & Education */}
          {(activeTab === 'all' || activeTab === 'education') && (
            <div className="bg-white rounded-2xl p-8 border-2 border-[#1B2A4A]/10 shadow-sm hover:shadow-md transition flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#3DBDBB] text-white text-xs font-bold px-3.5 py-1 rounded-bl-xl uppercase tracking-wider">
                Indispensable
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#3DBDBB] mb-1">
                  Éducation Canine
                </div>
                <h3 className="font-serif text-2xl text-[#1B2A4A] mb-3">Bilan Éducatif &amp; Comportemental</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl font-bold text-[#1B2A4A]">75 €</span>
                  <span className="text-sm text-gray-500">/ séance (1h30 - 2h)</span>
                </div>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Observation éthologique à domicile ou en extérieur, analyse des déclencheurs et remise d’un <strong>compte-rendu écrit sous 48h</strong>.
                </p>

                <div className="border-t border-gray-100 pt-5 mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">Séances de suivi :</h4>
                  <ul className="space-y-2.5 text-sm text-gray-600">
                    <li className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                        Séance individuelle (1h)
                      </span>
                      <strong className="text-[#1B2A4A]">55 €</strong>
                    </li>
                    <li className="flex items-center justify-between bg-[#FAFAF7] p-2 rounded-lg">
                      <span className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                        <strong>Pack 5 séances</strong>
                      </span>
                      <strong className="text-[#3DBDBB] text-base">250 €</strong>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                        <strong>Pack 10 séances</strong>
                      </span>
                      <strong className="text-[#1B2A4A]">480 €</strong>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                        École du chiot (1h)
                      </span>
                      <strong className="text-[#1B2A4A]">55 €</strong>
                    </li>
                  </ul>
                </div>
              </div>

              <button
                onClick={() => {
                  setSimServiceType('bilan-pack5');
                  const simEl = document.getElementById('simulateur');
                  if (simEl) simEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full mt-4 py-3 px-4 rounded-xl bg-[#1B2A4A] hover:bg-[#3DBDBB] text-white text-sm font-semibold transition text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Simuler cette formule</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Card 2: Suivi Félin */}
          {(activeTab === 'all' || activeTab === 'education') && (
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#3DBDBB] mb-1">
                  Comportement Félin
                </div>
                <h3 className="font-serif text-2xl text-[#1B2A4A] mb-3">Suivi Comportemental Chat</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl font-bold text-[#1B2A4A]">60 €</span>
                  <span className="text-sm text-gray-500">/ séance (1h - 1h30)</span>
                </div>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Intervention chez vous pour résoudre malpropreté, griffades de meubles, cohabitation difficile, stress ou tensions territoriales.
                </p>

                <div className="border-t border-gray-100 pt-5 mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">Ce qui est inclus :</h4>
                  <ul className="space-y-2.5 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#3DBDBB] shrink-0 mt-0.5" />
                      <span>Audit complet des 5 zones du territoire félin</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#3DBDBB] shrink-0 mt-0.5" />
                      <span>Plan d’aménagement et enrichissement</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#3DBDBB] shrink-0 mt-0.5" />
                      <span>Compte-rendu écrit + suivi à distance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#3DBDBB] shrink-0 mt-0.5" />
                      <span>Séance supplémentaire si nécessaire : <strong>50 €</strong></span>
                    </li>
                  </ul>
                </div>
              </div>

              <button
                onClick={() => {
                  setSimServiceType('suivi-felin');
                  const simEl = document.getElementById('simulateur');
                  if (simEl) simEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full mt-4 py-3 px-4 rounded-xl border-2 border-[#1B2A4A] text-[#1B2A4A] hover:bg-[#1B2A4A] hover:text-white text-sm font-semibold transition text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Calculer le devis félin</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Card 3: Promenades */}
          {(activeTab === 'all' || activeTab === 'promenade') && (
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#3DBDBB] mb-1">
                  Dépense &amp; Balades
                </div>
                <h3 className="font-serif text-2xl text-[#1B2A4A] mb-3">Promenades &amp; Dog-Walking</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl font-bold text-[#1B2A4A]">20 €</span>
                  <span className="text-sm text-gray-500">/ balade standard 1h</span>
                </div>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Balades adaptées en espaces verts sécurisés (Isère, parcs, collines) avec stimulation olfactive et rapport photo.
                </p>

                <div className="border-t border-gray-100 pt-5 mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">Formules disponibles :</h4>
                  <ul className="space-y-2.5 text-sm text-gray-600">
                    <li className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                        Courte (30 min)
                      </span>
                      <strong className="text-[#1B2A4A]">12 €</strong>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                        Standard (1h00)
                      </span>
                      <strong className="text-[#1B2A4A]">20 €</strong>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                        Longue (2h00)
                      </span>
                      <strong className="text-[#1B2A4A]">42 €</strong>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                        Collective encadrée (max 3)
                      </span>
                      <strong className="text-[#1B2A4A]">28 €</strong>
                    </li>
                    <li className="flex items-center justify-between bg-teal-50/80 p-2 rounded-lg">
                      <span className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                        <strong>Forfait 10 balades (1h)</strong>
                      </span>
                      <strong className="text-[#3DBDBB] text-base">180 €</strong>
                    </li>
                  </ul>
                </div>
              </div>

              <button
                onClick={() => {
                  setSimServiceType('forfait-promenades');
                  const simEl = document.getElementById('simulateur');
                  if (simEl) simEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full mt-4 py-3 px-4 rounded-xl border-2 border-[#1B2A4A] text-[#1B2A4A] hover:bg-[#1B2A4A] hover:text-white text-sm font-semibold transition text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Calculer pour mes balades</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Card 4: Pet-Sitting */}
          {(activeTab === 'all' || activeTab === 'sitting') && (
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between md:col-span-2 lg:col-span-3">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#3DBDBB]">
                      Garde à votre domicile
                    </span>
                    <h3 className="font-serif text-2xl text-[#1B2A4A]">
                      Pet-Sitting &amp; Visites à Domicile (Chiens &amp; Chats)
                    </h3>
                  </div>
                  <div className="px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Pré-visite de 30 min offerte</span>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-6 leading-relaxed max-w-4xl">
                  Prise en charge attentive chez vous pour limiter le stress du déplacement. Repas, litière propre, brossage, jeux, câlins, nouvelles et photos quotidiennes.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#FAFAF7] p-6 rounded-xl mb-6">
                  {/* Chat */}
                  <div className="border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-6">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-serif font-bold text-lg text-[#1B2A4A]">Chats</h4>
                      <span className="text-xs text-gray-500 font-medium">À partir de 20 € / visite</span>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex justify-between">
                        <span>Visite standard (1h00) :</span>
                        <strong className="text-[#1B2A4A]">20 €</strong>
                      </li>
                      <li className="flex justify-between">
                        <span>Visite confort (1h30) :</span>
                        <strong className="text-[#1B2A4A]">28 €</strong>
                      </li>
                      <li className="flex justify-between">
                        <span>Visite longue présence (2h00) :</span>
                        <strong className="text-[#1B2A4A]">40 €</strong>
                      </li>
                    </ul>
                  </div>

                  {/* Chien */}
                  <div className="pt-4 md:pt-0 md:pl-2">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-serif font-bold text-lg text-[#1B2A4A]">Chiens</h4>
                      <span className="text-xs text-gray-500 font-medium">À partir de 24 € / visite</span>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex justify-between">
                        <span>Visite standard (1h00) :</span>
                        <strong className="text-[#1B2A4A]">24 €</strong>
                      </li>
                      <li className="flex justify-between">
                        <span>Visite confort (1h30) :</span>
                        <strong className="text-[#1B2A4A]">32 €</strong>
                      </li>
                      <li className="flex justify-between">
                        <span>Visite longue présence (2h00) :</span>
                        <strong className="text-[#1B2A4A]">44 €</strong>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-500 italic">
                  Petits soins inclus sans surcoût : relève du courrier, aération, arrosage de vos plantes d&apos;intérieur.
                </p>
                <button
                  onClick={() => {
                    setSimServiceType('sitting-chat-1h');
                    const simEl = document.getElementById('simulateur');
                    if (simEl) simEl.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#1B2A4A] hover:bg-[#3DBDBB] text-white text-sm font-semibold transition cursor-pointer"
                >
                  Estimer ma période de vacances
                </button>
              </div>
            </div>
          )}
        </div>

        {/* INTERACTIVE SIMULATOR SECTION */}
        <div
          id="simulateur"
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200/80 relative overflow-hidden"
        >
          {/* Top banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-gray-100">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-[#1B2A4A]">
                Simulateur de Devis Personnalisé
              </h3>
              <p className="text-sm text-gray-500">
                Calculez votre estimation immédiate et transférez-la directement dans votre demande.
              </p>
            </div>

            {/* Student discount toggle */}
            <label className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-amber-50/80 border border-amber-200 cursor-pointer hover:bg-amber-100/60 transition">
              <input
                type="checkbox"
                checked={isStudent}
                onChange={(e) => setIsStudent(e.target.checked)}
                className="w-4 h-4 text-[#1B2A4A] rounded border-gray-300 focus:ring-[#3DBDBB]"
              />
              <div className="text-left">
                <div className="text-xs font-bold text-amber-900 flex items-center gap-1">
                  <BadgePercent className="w-3.5 h-3.5 text-amber-700" />
                  <span>Remise Étudiante (-10%)</span>
                </div>
                <div className="text-[11px] text-amber-700">Sur justificatif (hors packs)</div>
              </div>
            </label>
          </div>

          {/* Form controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
            {/* Left Controls (8 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                  1. Choisissez votre prestation :
                </label>
                <select
                  value={simServiceType}
                  onChange={(e) => setSimServiceType(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-gray-300 bg-white text-gray-800 text-sm font-medium focus:ring-2 focus:ring-[#3DBDBB] focus:border-transparent outline-none transition"
                >
                  <optgroup label="🐶 Éducation Canine">
                    <option value="bilan-pack5">Bilan Éducatif + Pack 5 Séances (Recommandé) — 325 €</option>
                    <option value="bilan-pack10">Bilan Éducatif + Pack 10 Séances — 555 €</option>
                    <option value="bilan-seul">Bilan Éducatif seul (1h30-2h) — 75 €</option>
                    <option value="seance-seule">1 Séance individuelle de suivi (1h) — 55 €</option>
                    <option value="ecole-chiot">École du chiot (8-16 sem.) 1 séance — 55 €</option>
                  </optgroup>
                  <optgroup label="🐱 Comportement Félin">
                    <option value="suivi-felin">Suivi Comportemental Félin à domicile (1h-1h30) — 60 €</option>
                  </optgroup>
                  <optgroup label="🌲 Promenades Dog-Walking">
                    <option value="forfait-promenades">Forfait 10 Promenades 1h — 180 €</option>
                    <option value="promenade-unitaire">Promenades unitaires à la carte (1h)</option>
                  </optgroup>
                  <optgroup label="🏡 Pet-Sitting à Domicile">
                    <option value="sitting-chat-1h">Pet-Sitting Chat (1h / visite) — 20 € / passage</option>
                    <option value="sitting-chat-1h30">Pet-Sitting Chat Confort (1h30 / visite) — 28 € / passage</option>
                    <option value="sitting-chien-1h">Pet-Sitting Chien (1h / visite) — 24 € / passage</option>
                  </optgroup>
                </select>
              </div>

              {/* Dynamic Sub-options */}
              {(simServiceType.startsWith('sitting-') || simServiceType === 'promenade-unitaire') && (
                <div className="p-4 rounded-xl bg-[#FAFAF7] border border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {simServiceType.startsWith('sitting-') ? (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                          <CalendarDays className="w-4 h-4 text-[#3DBDBB]" />
                          Nombre de jours de garde :
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="60"
                          value={customDays}
                          onChange={(e) => setCustomDays(Math.max(1, parseInt(e.target.value) || 1))}
                          className="w-full p-2.5 rounded-lg border border-gray-300 text-sm font-semibold bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-[#3DBDBB]" />
                          Visites par jour :
                        </label>
                        <select
                          value={visitsPerDay}
                          onChange={(e) => setVisitsPerDay(parseInt(e.target.value))}
                          className="w-full p-2.5 rounded-lg border border-gray-300 text-sm font-semibold bg-white"
                        >
                          <option value="1">1 passage / jour</option>
                          <option value="2">2 passages / jour</option>
                          <option value="3">3 passages / jour</option>
                        </select>
                      </div>
                    </>
                  ) : (
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Nombre de balades souhaitées :
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="30"
                        value={walksCount}
                        onChange={(e) => setWalksCount(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full p-2.5 rounded-lg border border-gray-300 text-sm font-semibold bg-white"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Commune / Mileage Selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#3DBDBB]" />
                    2. Votre commune de résidence :
                  </label>
                  <span className="text-xs font-semibold text-[#3DBDBB]">
                    {selectedCommune.zoneLabel}
                  </span>
                </div>
                <select
                  value={selectedCommuneName}
                  onChange={(e) => setSelectedCommuneName(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-gray-300 bg-white text-gray-800 text-sm font-medium focus:ring-2 focus:ring-[#3DBDBB] outline-none transition"
                >
                  {COMMUNE_LIST.map((com) => (
                    <option key={com.name} value={com.name}>
                      {com.name} ({com.postalCode}) — {com.zoneLabel} : {com.surcharge}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-gray-500 mt-2">
                  Départ depuis Meylan (38240). Les 8 premiers kilomètres sont toujours inclus dans le tarif de base !
                </p>
              </div>
            </div>

            {/* Right Recap Card (5 cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#1B2A4A] to-[#16223B] text-white p-7 rounded-2xl flex flex-col justify-between shadow-lg">
              <div>
                <div className="flex items-center justify-between text-xs text-[#3DBDBB] uppercase font-bold tracking-wider mb-2">
                  <span>Récapitulatif estimatif</span>
                  <span>TVA non applicable</span>
                </div>

                <h4 className="font-serif text-xl font-bold text-white mb-4">
                  {calculatedEstimate.serviceLabel}
                </h4>

                <div className="space-y-3 text-xs border-y border-white/10 py-4 mb-4">
                  <div className="flex justify-between text-gray-300">
                    <span>Prestation de base :</span>
                    <span className="font-semibold text-white">{calculatedEstimate.basePrice} €</span>
                  </div>

                  {isStudent && calculatedEstimate.eligibleForDiscount && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Remise étudiante (-10%) :</span>
                      <span className="font-semibold">-{calculatedEstimate.discountAmount} €</span>
                    </div>
                  )}

                  <div className="flex justify-between text-gray-300">
                    <span>
                      Déplacement ({calculatedEstimate.tripCount} passage(s) • {selectedCommune.name}) :
                    </span>
                    <span className="font-semibold text-white">
                      {calculatedEstimate.totalTravelFee === 0
                        ? 'Inclus (0 €)'
                        : `+${calculatedEstimate.totalTravelFee} €`}
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-sm font-medium text-gray-300">Total estimé :</span>
                  <div className="text-right">
                    <span className="text-4xl font-bold text-[#3DBDBB]">
                      {calculatedEstimate.finalTotal} €
                    </span>
                    <span className="text-xs text-gray-400 block">Net à payer (Art. 293 B du CGI)</span>
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleTransferToContact}
                  className={`w-full py-4 px-5 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg ${
                    appliedToast
                      ? 'bg-emerald-500 text-white'
                      : 'bg-[#3DBDBB] hover:bg-[#32A8A6] text-[#1B2A4A]'
                  }`}
                >
                  {appliedToast ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Transféré au formulaire !</span>
                    </>
                  ) : (
                    <>
                      <span>Transférer au formulaire de contact</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <p className="text-[10px] text-gray-400 text-center mt-3">
                  Devis sans engagement. Un plan précis vous sera confirmé lors de notre premier échange.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Legal note bottom */}
        <div className="mt-12 text-center text-xs text-gray-500 max-w-4xl mx-auto bg-gray-50 p-4 rounded-xl border border-gray-200/60">
          <p>
            <strong>Note légale &amp; facilités :</strong> TVA non applicable, article 293 B du CGI. Facilités de paiement en 2 ou 3 fois sans frais disponibles pour les packs 5 et 10 séances. Remise étudiante de -10% applicable sur justificatif en cours de validité (hors packs et forfaits déjà remisés).
          </p>
        </div>
      </div>
    </section>
  );
};
