import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';

interface FooterProps {
  onOpenLegal: (type: 'mentions' | 'cgv' | 'confidentialite') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  return (
    <footer className="bg-[#FAFAF7] border-t border-gray-200/80 pt-16 pb-12 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Col 1: Brand & Bio (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="font-serif text-2xl font-bold tracking-tight text-[#1B2A4A]">
              ANIMA<span className="text-[#3DBDBB]">&apos;</span>RA
            </div>
            <p className="text-sm text-gray-600 max-w-sm italic leading-relaxed">
              « Accompagner le lien, guider le pas » — Une approche scientifique, éthique et bienveillante pour vos chiens et chats à Meylan et sur l&apos;agglomération grenobloise.
            </p>
          </div>

          {/* Col 2: Services & Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif font-bold text-xs uppercase tracking-widest text-[#1B2A4A]">
              Prestations
            </h4>
            <ul className="text-xs text-gray-600 space-y-2">
              <li>
                <a href="#prestations" className="hover:text-[#3DBDBB] transition">
                  Bilan éducatif &amp; comportemental
                </a>
              </li>
              <li>
                <a href="#prestations" className="hover:text-[#3DBDBB] transition">
                  Séances individuelles canines
                </a>
              </li>
              <li>
                <a href="#prestations" className="hover:text-[#3DBDBB] transition">
                  École du chiot (8-16 semaines)
                </a>
              </li>
              <li>
                <a href="#prestations" className="hover:text-[#3DBDBB] transition">
                  Suivi comportemental félin
                </a>
              </li>
              <li>
                <a href="#prestations" className="hover:text-[#3DBDBB] transition">
                  Promenades &amp; Dog-Walking
                </a>
              </li>
              <li>
                <a href="#prestations" className="hover:text-[#3DBDBB] transition">
                  Pet-Sitting &amp; Garde à domicile
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Qualifications & Legal (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif font-bold text-xs uppercase tracking-widest text-[#1B2A4A]">
              Garanties &amp; Qualifications
            </h4>
            <ul className="text-xs text-gray-600 space-y-2">
              <li className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                <span>Certification Professionnelle RS7006</span>
              </li>
              <li className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                <span>Attestation Officielle ACACED (Chien &amp; Chat)</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                <span>Assurance RC Pro Hiscox (N° HSXIN320080064A)</span>
              </li>
            </ul>

            <div className="pt-3 border-t border-gray-200 flex flex-wrap gap-4 text-xs text-gray-500 font-medium">
              <button
                onClick={() => onOpenLegal('mentions')}
                className="hover:text-[#3DBDBB] transition cursor-pointer"
              >
                Mentions Légales
              </button>
              <span>•</span>
              <button
                onClick={() => onOpenLegal('cgv')}
                className="hover:text-[#3DBDBB] transition cursor-pointer"
              >
                CGV
              </button>
              <span>•</span>
              <button
                onClick={() => onOpenLegal('confidentialite')}
                className="hover:text-[#3DBDBB] transition cursor-pointer"
              >
                Confidentialité RGPD
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright & SIRET */}
        <div className="pt-8 border-t border-gray-200 text-center text-xs text-gray-500 space-y-1.5">
          <p>
            Anima&apos;ra — Nadège — Micro-entreprise — SIRET 999 576 119 00013 — Code APE 9609Z — 38240 Meylan
          </p>
          <p className="text-[11px] text-gray-400">
            TVA non applicable, art. 293 B du CGI. Tous droits réservés &copy; {new Date().getFullYear()}.
          </p>
        </div>
      </div>
    </footer>
  );
};
