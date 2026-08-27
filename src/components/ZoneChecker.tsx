import React, { useState } from 'react';
import { COMMUNE_LIST } from '../data/animaData';
import { MapPin, Search, CheckCircle2, AlertCircle, Compass } from 'lucide-react';

export const ZoneChecker: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCommunes = COMMUNE_LIST.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.postalCode.includes(searchTerm)
  );

  return (
    <section id="secteur" className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1B2A4A] mb-4">
            Vérifiez votre commune d’intervention
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Je me déplace directement à votre domicile sur Meylan, Grenoble et toute la vallée du Grésivaudan pour que votre animal reste dans son environnement habituel.
          </p>
        </div>

        {/* 3 Zone Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="p-6 rounded-2xl bg-teal-50/70 border border-teal-200">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-full bg-[#3DBDBB] text-white font-bold flex items-center justify-center text-sm shadow-sm">
                1
              </span>
              <div>
                <h3 className="font-serif font-bold text-[#1B2A4A]">Zone 1 : 0 à 8 km</h3>
                <span className="text-xs text-teal-800 font-semibold">Déplacement 100% Inclus</span>
              </div>
            </div>
            <p className="text-xs text-gray-600">
              Meylan, Grenoble, La Tronche, Corenc, Montbonnot, Saint-Ismier, Domène, Gières, Biviers, Venon.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-full bg-[#1B2A4A] text-white font-bold flex items-center justify-center text-sm shadow-sm">
                2
              </span>
              <div>
                <h3 className="font-serif font-bold text-[#1B2A4A]">Zone 2 : 8 à 15 km</h3>
                <span className="text-xs text-amber-800 font-semibold">+ 5 € / déplacement</span>
              </div>
            </div>
            <p className="text-xs text-gray-600">
              Échirolles, Fontaine, Eybens, Poisat, Seyssinet, Crolles, Bernin, Le Versoud, Saint-Nazaire-les-Eymes.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-full bg-gray-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                3
              </span>
              <div>
                <h3 className="font-serif font-bold text-[#1B2A4A]">Zone 3 : &gt; 15 km</h3>
                <span className="text-xs text-gray-700 font-semibold">Devis kilométrique personnalisé</span>
              </div>
            </div>
            <p className="text-xs text-gray-600">
              Le Touvet, Pontcharra, Voiron, Voreppe, Chamrousse et autres communes limitrophes sur demande.
            </p>
          </div>
        </div>

        {/* Live Search Tool */}
        <div className="bg-[#FAFAF7] rounded-2xl p-6 md:p-8 border border-gray-200">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Recherchez votre commune ou code postal (ex: Meylan, Grenoble, 38330, Crolles)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-300 bg-white text-sm focus:ring-2 focus:ring-[#3DBDBB] focus:border-transparent outline-none shadow-sm"
            />
          </div>

          {/* Results list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-72 overflow-y-auto pr-1">
            {filteredCommunes.length > 0 ? (
              filteredCommunes.map((commune) => (
                <div
                  key={commune.name}
                  className="p-3.5 rounded-xl bg-white border border-gray-200/80 flex items-center justify-between shadow-xs hover:border-[#3DBDBB] transition"
                >
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-[#1B2A4A]">
                        {commune.name}{' '}
                        <span className="text-xs font-normal text-gray-500">
                          ({commune.postalCode})
                        </span>
                      </div>
                      <div className="text-[11px] text-gray-500">
                        ~{commune.distanceKm} km de Meylan
                      </div>
                    </div>
                  </div>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-semibold shrink-0 ${
                      commune.zone === 1
                        ? 'bg-teal-100 text-teal-800'
                        : commune.zone === 2
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {commune.surcharge}
                  </span>
                </div>
              ))
            ) : (
              <div className="col-span-full py-8 text-center text-gray-500 text-sm">
                <AlertCircle className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                <span>
                  Commune non répertoriée dans la liste rapide ? Je me déplace également sur devis kilométrique. Contactez-moi directement !
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
