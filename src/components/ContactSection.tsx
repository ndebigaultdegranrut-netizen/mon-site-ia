import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  Instagram, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Copy, 
  Check,
  Calendar,
  AlertCircle
} from 'lucide-react';

interface ContactSectionProps {
  initialService?: string;
  initialCommune?: string;
  initialEstimate?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService = '',
  initialCommune = '',
  initialEstimate = '',
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(initialCommune);
  const [petType, setPetType] = useState('Chien');
  const [petNameAge, setPetNameAge] = useState('');
  const [service, setService] = useState(initialService || 'Bilan Éducatif & Comportemental');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  
  const [estimateRecap, setEstimateRecap] = useState(initialEstimate);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Sync props if updated from simulator
  useEffect(() => {
    if (initialService) setService(initialService);
    if (initialCommune) setCity(initialCommune);
    if (initialEstimate) setEstimateRecap(initialEstimate);
  }, [initialService, initialCommune, initialEstimate]);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate reliable dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 900);
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setPetNameAge('');
    setMessage('');
    setPreferredDate('');
    setIsSuccess(false);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#1B2A4A] text-white relative overflow-hidden">
      {/* Background soft ambient accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#3DBDBB]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3DBDBB]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">
                Échangeons sur votre situation
              </h2>
              <p className="text-gray-300 text-base leading-relaxed">
                Chaque binôme est unique. Je vous réponds personnellement sous 24 à 48h ouvrées pour faire le point sur vos besoins et fixer une première rencontre.
              </p>
            </div>

            {/* Direct cards */}
            <div className="space-y-4">
              {/* Phone */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#3DBDBB] transition flex items-center justify-between group">
                <a href="tel:0630171994" className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#3DBDBB] text-[#1B2A4A] flex items-center justify-center font-bold shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Téléphone direct</div>
                    <div className="font-serif font-bold text-lg text-white group-hover:text-[#3DBDBB] transition">
                      06 30 17 19 94
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('0630171994', 'phone')}
                  className="p-2 text-gray-400 hover:text-white rounded-lg transition"
                  title="Copier le numéro"
                >
                  {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Email */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#3DBDBB] transition flex items-center justify-between group">
                <a href="mailto:animaraeducation@gmail.com" className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#3DBDBB] text-[#1B2A4A] flex items-center justify-center font-bold shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Adresse e-mail</div>
                    <div className="font-medium text-sm text-white group-hover:text-[#3DBDBB] transition truncate max-w-[200px] sm:max-w-none">
                      animaraeducation@gmail.com
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('animaraeducation@gmail.com', 'email')}
                  className="p-2 text-gray-400 hover:text-white rounded-lg transition"
                  title="Copier l'email"
                >
                  {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Instagram */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#3DBDBB] transition flex items-center justify-between group">
                <a
                  href="https://www.instagram.com/animara.dog.cat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center font-bold shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Instagram officiel</div>
                    <div className="font-serif font-bold text-base text-white group-hover:text-[#3DBDBB] transition">
                      @animara.dog.cat
                    </div>
                  </div>
                </a>
              </div>

              {/* Location */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 text-[#3DBDBB] flex items-center justify-center font-bold shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-xs text-gray-300">
                  <strong className="text-white block text-sm mb-0.5">Secteur d&apos;intervention</strong>
                  Meylan (38240), Grenoble et toute la vallée du Grésivaudan à domicile.
                </div>
              </div>
            </div>

            {/* Quick reassurance */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-400 flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#3DBDBB] shrink-0" />
              <span>Réponse garantie sous 24 à 48h. Rendez-vous du lundi au samedi.</span>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white text-gray-900 p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-100 relative">
              {isSuccess ? (
                <div className="py-12 text-center space-y-5 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#1B2A4A] font-bold">
                    Demande bien reçue !
                  </h3>
                  <p className="text-gray-600 text-sm max-w-md mx-auto leading-relaxed">
                    Merci <strong>{name || 'beaucoup'}</strong> pour votre message. Nadège vous contactera très rapidement par téléphone ou par e-mail afin d&apos;échanger sur votre compagnon.
                  </p>

                  <div className="p-4 rounded-2xl bg-[#FAFAF7] border border-gray-200 text-xs text-gray-700 text-left max-w-md mx-auto space-y-1">
                    <div><strong>Prestation :</strong> {service}</div>
                    {city && <div><strong>Commune :</strong> {city}</div>}
                    {petNameAge && <div><strong>Animal :</strong> {petNameAge}</div>}
                  </div>

                  <button
                    onClick={resetForm}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-[#1B2A4A] text-white text-xs font-semibold hover:bg-[#3DBDBB] transition cursor-pointer"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="font-serif text-2xl text-[#1B2A4A] font-bold mb-1">
                      Demande de renseignements ou de rendez-vous
                    </h3>
                    <p className="text-xs text-gray-500">
                      Remplissez ce formulaire pour me présenter votre animal et vos disponibilités.
                    </p>
                  </div>

                  {/* Simulator injected banner */}
                  {estimateRecap && (
                    <div className="p-3.5 rounded-xl bg-[#EBF8F8] border border-[#3DBDBB]/40 text-xs text-[#1B2A4A]">
                      <strong>Estimation importée du simulateur :</strong>
                      <div className="text-gray-600 mt-0.5">{estimateRecap}</div>
                    </div>
                  )}

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Votre Nom &amp; Prénom *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex: Camille Bernard"
                        className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#3DBDBB] focus:border-transparent outline-none transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Téléphone portable *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="06 00 00 00 00"
                        className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#3DBDBB] focus:border-transparent outline-none transition"
                      />
                    </div>
                  </div>

                  {/* Email & City */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Adresse e-mail *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nom@exemple.fr"
                        className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#3DBDBB] focus:border-transparent outline-none transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Commune de résidence *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Ex: Meylan (38240)"
                        className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#3DBDBB] focus:border-transparent outline-none transition"
                      />
                    </div>
                  </div>

                  {/* Animal Info & Prestation */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Animal concerné
                      </label>
                      <select
                        value={petType}
                        onChange={(e) => setPetType(e.target.value)}
                        className="w-full p-3 rounded-xl border border-gray-300 text-sm bg-white focus:ring-2 focus:ring-[#3DBDBB] outline-none"
                      >
                        <option value="Chien">Chien</option>
                        <option value="Chiot">Chiot (&lt; 4 mois)</option>
                        <option value="Chat">Chat</option>
                        <option value="Les deux">Chien &amp; Chat</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Nom, race et âge de l&apos;animal
                      </label>
                      <input
                        type="text"
                        value={petNameAge}
                        onChange={(e) => setPetNameAge(e.target.value)}
                        placeholder="Ex: Nola, Berger Australien, 2 ans"
                        className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#3DBDBB] outline-none"
                      />
                    </div>
                  </div>

                  {/* Service selection */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Prestation souhaitée
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full p-3 rounded-xl border border-gray-300 text-sm bg-white focus:ring-2 focus:ring-[#3DBDBB] outline-none"
                    >
                      <option value="Bilan Éducatif & Comportemental Canin (75€)">
                        Bilan Éducatif &amp; Comportemental Canin (75 €)
                      </option>
                      <option value="Bilan + Pack 5 Séances Éducation (325€)">
                        Bilan + Pack 5 Séances Éducation Canine (325 €)
                      </option>
                      <option value="École du Chiot (55€)">École du Chiot (55 €)</option>
                      <option value="Suivi Comportemental Félin (60€)">
                        Suivi Comportemental Félin à domicile (60 €)
                      </option>
                      <option value="Pet-Sitting / Garde Chat à Domicile">
                        Pet-Sitting / Garde Chat à Domicile
                      </option>
                      <option value="Pet-Sitting / Garde Chien à Domicile">
                        Pet-Sitting / Garde Chien à Domicile
                      </option>
                      <option value="Promenades & Dog-Walking">
                        Promenades &amp; Dog-Walking
                      </option>
                      <option value="Autre demande / Renseignement">
                        Autre demande / Renseignement
                      </option>
                    </select>
                  </div>

                  {/* Date preference */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#3DBDBB]" />
                      Date ou période souhaitée pour démarrer (optionnel)
                    </label>
                    <input
                      type="text"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      placeholder="Ex: Dès que possible, ou du 10 au 17 août pour une garde..."
                      className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#3DBDBB] outline-none"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Votre message &amp; description de la situation *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Décrivez vos attentes, les habitudes de votre compagnon ou les difficultés rencontrées..."
                      className="w-full p-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#3DBDBB] outline-none resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-xl bg-[#3DBDBB] hover:bg-[#2B9B99] text-[#1B2A4A] font-bold text-sm uppercase tracking-widest transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">Envoi de la demande en cours...</span>
                    ) : (
                      <>
                        <span>Envoyer ma demande à Nadège</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-gray-400 text-center mt-2">
                    🔒 Vos informations restent strictement confidentielles et ne sont utilisées que pour répondre à votre demande.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
