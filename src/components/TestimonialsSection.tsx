import React, { useState } from 'react';
import { TESTIMONIALS_DATA, TestimonialItem } from '../data/animaData';
import { Star, MessageSquareQuote, Plus, Check, MapPin, Sparkles } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [reviews, setReviews] = useState<TestimonialItem[]>(TESTIMONIALS_DATA);
  const [filter, setFilter] = useState<'all' | 'dog' | 'cat' | 'both'>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state for new review
  const [newName, setNewName] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newPetNames, setNewPetNames] = useState('');
  const [newPetType, setNewPetType] = useState<'dog' | 'cat' | 'both'>('dog');
  const [newService, setNewService] = useState('Éducation canine');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const filteredReviews = reviews.filter((r) => {
    if (filter === 'all') return true;
    if (filter === 'dog') return r.petType === 'dog' || r.petType === 'both';
    if (filter === 'cat') return r.petType === 'cat' || r.petType === 'both';
    return true;
  });

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    const newRev: TestimonialItem = {
      id: `custom-${Date.now()}`,
      author: newName.trim(),
      location: newCity.trim() || 'Agglomération Grenobloise',
      petNames: newPetNames.trim() || 'Compagnon',
      petType: newPetType,
      rating: newRating,
      date: 'À l’instant',
      serviceUsed: newService,
      text: `« ${newComment.trim()} »`,
    };

    setReviews([newRev, ...reviews]);
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowAddModal(false);
      setNewName('');
      setNewCity('');
      setNewPetNames('');
      setNewComment('');
    }, 1200);
  };

  return (
    <section className="py-24 bg-[#FAFAF7] border-b border-gray-200/60">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-[#1B2A4A]">
              Ce que disent les familles
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              Des binômes humains-animaux accompagnés avec succès à Meylan et en Isère.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 rounded-xl bg-white border border-gray-300 hover:border-[#3DBDBB] text-xs font-bold uppercase tracking-wider text-[#1B2A4A] hover:text-[#3DBDBB] transition shadow-xs flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Partager mon avis</span>
          </button>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-10 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'Tous les témoignages' },
            { id: 'dog', label: 'Chiens' },
            { id: 'cat', label: 'Chats' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer shrink-0 ${
                filter === btn.id
                  ? 'bg-[#1B2A4A] text-white shadow-xs'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">{rev.date}</span>
                </div>

                <p className="text-gray-700 text-sm md:text-base italic leading-relaxed mb-6 font-serif">
                  {rev.text}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#1B2A4A] text-sm">
                    {rev.author} &amp; {rev.petNames}
                  </div>
                  <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#3DBDBB]" />
                    <span>{rev.location}</span>
                  </div>
                </div>

                <span className="text-[11px] font-semibold text-[#3DBDBB] bg-teal-50 px-2.5 py-1 rounded-md border border-teal-100">
                  {rev.serviceUsed}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal: Add review */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B2A4A]/60 backdrop-blur-sm">
            <div className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl relative">
              <h3 className="font-serif text-2xl text-[#1B2A4A] mb-2">Partager votre témoignage</h3>
              <p className="text-xs text-gray-500 mb-6">
                Votre retour aide d’autres familles à trouver l’accompagnement idéal pour leur compagnon.
              </p>

              {submitSuccess ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-xl text-[#1B2A4A]">Merci pour votre retour !</h4>
                  <p className="text-xs text-gray-600">Votre avis a bien été publié.</p>
                </div>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Votre prénom</label>
                      <input
                        type="text"
                        required
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Ex: Sophie"
                        className="w-full p-2.5 text-xs rounded-xl border border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Votre ville</label>
                      <input
                        type="text"
                        required
                        value={newCity}
                        onChange={(e) => setNewCity(e.target.value)}
                        placeholder="Ex: Meylan"
                        className="w-full p-2.5 text-xs rounded-xl border border-gray-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Nom de l&apos;animal</label>
                      <input
                        type="text"
                        value={newPetNames}
                        onChange={(e) => setNewPetNames(e.target.value)}
                        placeholder="Ex: Lucky (Golden)"
                        className="w-full p-2.5 text-xs rounded-xl border border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Type d&apos;animal</label>
                      <select
                        value={newPetType}
                        onChange={(e) => setNewPetType(e.target.value as any)}
                        className="w-full p-2.5 text-xs rounded-xl border border-gray-300 bg-white"
                      >
                        <option value="dog">Chien</option>
                        <option value="cat">Chat</option>
                        <option value="both">Les deux</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Prestation réalisée</label>
                    <input
                      type="text"
                      value={newService}
                      onChange={(e) => setNewService(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-xl border border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Votre message</label>
                    <textarea
                      required
                      rows={3}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Racontez votre expérience avec Nadège..."
                      className="w-full p-2.5 text-xs rounded-xl border border-gray-300"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-3">
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-[#1B2A4A] text-white text-xs font-bold hover:bg-[#3DBDBB] transition"
                    >
                      Publier l&apos;avis
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
