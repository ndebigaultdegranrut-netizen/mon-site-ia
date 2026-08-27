import React from 'react';
import { X, ShieldCheck, FileText, Scale } from 'lucide-react';

interface LegalModalProps {
  type: 'mentions' | 'cgv' | 'confidentialite' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B2A4A]/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div
        className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-gray-100 overflow-hidden my-8 relative animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#1B2A4A] text-white p-6 md:p-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {type === 'mentions' && <Scale className="w-6 h-6 text-[#3DBDBB]" />}
            {type === 'cgv' && <FileText className="w-6 h-6 text-[#3DBDBB]" />}
            {type === 'confidentialite' && <ShieldCheck className="w-6 h-6 text-[#3DBDBB]" />}
            <div>
              <h3 className="font-serif text-2xl font-bold text-white">
                {type === 'mentions' && 'Mentions Légales'}
                {type === 'cgv' && 'Conditions Générales de Vente (CGV)'}
                {type === 'confidentialite' && 'Politique de Confidentialité (RGPD)'}
              </h3>
              <p className="text-xs text-[#3DBDBB] mt-0.5">Anima&apos;ra — Meylan &amp; Agglomération Grenobloise</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 max-h-[65vh] overflow-y-auto space-y-4 text-xs md:text-sm text-gray-700 leading-relaxed">
          {type === 'mentions' && (
            <>
              <h4 className="font-serif font-bold text-base text-[#1B2A4A]">1. Identification de l&apos;entreprise</h4>
              <p>
                <strong>Nom commercial :</strong> ANIMA&apos;RA<br />
                <strong>Responsable légale :</strong> Nadège (Entrepreneur Individuel / Micro-entreprise)<br />
                <strong>Adresse de domiciliation :</strong> 38240 Meylan, France<br />
                <strong>Numéro SIRET :</strong> 999 576 119 00013<br />
                <strong>Code APE :</strong> 9609Z (Autres services personnels n.c.a.)<br />
                <strong>Régime fiscal :</strong> TVA non applicable, article 293 B du CGI (Franchise en base de TVA)<br />
                <strong>Contact électronique :</strong> animaraeducation@gmail.com<br />
                <strong>Téléphone :</strong> 06 30 17 19 94
              </p>

              <h4 className="font-serif font-bold text-base text-[#1B2A4A] pt-3">2. Qualifications professionnelles &amp; Assurances</h4>
              <p>
                • <strong>Certification Professionnelle RS7006 :</strong> Éducateur canin et comportementaliste enregistrée au répertoire spécifique de France Compétences.<br />
                • <strong>Attestation ACACED :</strong> Attestation de connaissances pour les animaux de compagnie d&apos;espèces domestiques (Chien &amp; Chat) délivrée par le Ministère de l&apos;Agriculture.<br />
                • <strong>Assurance Responsabilité Civile Professionnelle :</strong> Souscrite auprès de HISCOX France — Police N° <strong>HSXIN320080064A</strong>, couvrant l&apos;ensemble des activités d&apos;éducation, comportementalisme, promenade et pet-sitting.
              </p>

              <h4 className="font-serif font-bold text-base text-[#1B2A4A] pt-3">3. Propriété intellectuelle</h4>
              <p>
                L&apos;ensemble du contenu du site (textes, logos, illustrations mascottes Java &amp; Pixel, charte graphique) est protégé par les dispositions du Code de la Propriété Intellectuelle. Toute reproduction non autorisée est formellement interdite.
              </p>
            </>
          )}

          {type === 'cgv' && (
            <>
              <h4 className="font-serif font-bold text-base text-[#1B2A4A]">1. Objet des prestations</h4>
              <p>
                Anima&apos;ra propose des prestations d&apos;éducation canine, de bilan comportemental canin et félin, de promenades canines et de visites à domicile (pet-sitting) réalisées par Nadège.
              </p>

              <h4 className="font-serif font-bold text-base text-[#1B2A4A] pt-2">2. Tarifs &amp; Modalités de paiement</h4>
              <p>
                Les prix sont indiqués en Euros nets (TVA non applicable, art. 293 B du CGI). Le règlement s&apos;effectue par virement, chèque ou espèces à la fin de chaque séance unitaire, ou à la commande pour les packs 5 et 10 séances. Des facilités de paiement en 2 ou 3 fois sans frais sont accordées pour les packs. Une remise étudiante de -10% est applicable sur présentation d&apos;un justificatif en cours de validité (hors packs et suppléments kilométriques).
              </p>

              <h4 className="font-serif font-bold text-base text-[#1B2A4A] pt-2">3. Frais de déplacement</h4>
              <p>
                Les déplacements sont inclus dans un rayon de 0 à 8 km autour de Meylan (Zone 1). Un supplément de +5 € par passage est appliqué en Zone 2 (8 à 15 km). Au-delà de 15 km (Zone 3), un devis préalable kilométrique est établi.
              </p>

              <h4 className="font-serif font-bold text-base text-[#1B2A4A] pt-2">4. Annulation et report</h4>
              <p>
                Toute séance annulée moins de 24h à l&apos;avance par le client est considérée comme due, sauf cas de force majeure ou certificat vétérinaire.
              </p>
            </>
          )}

          {type === 'confidentialite' && (
            <>
              <h4 className="font-serif font-bold text-base text-[#1B2A4A]">Protection des données personnelles (RGPD)</h4>
              <p>
                Les informations recueillies via les formulaires de contact et d&apos;estimation (nom, email, téléphone, commune, données sur l&apos;animal) sont enregistrées exclusivement dans le cadre du traitement de votre demande et de la relation commerciale avec Anima&apos;ra.
              </p>
              <p>
                Elles ne sont en aucun cas vendues, cédées ou transmises à des tiers. Conformément à la loi « Informatique et Libertés » et au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression des données vous concernant sur simple demande par email à : <strong>animaraeducation@gmail.com</strong>.
              </p>
            </>
          )}
        </div>

        {/* Footer button */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#1B2A4A] text-white text-xs font-semibold hover:bg-[#3DBDBB] transition cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
