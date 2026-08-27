import React from 'react';
import { Award, Home, Key, Brain, Sparkles, CheckCircle2 } from 'lucide-react';

export const DifferenceSection: React.FC = () => {
  const diffPoints = [
    {
      icon: <Award className="w-7 h-7 text-[#3DBDBB]" />,
      title: 'Formée & Certifiée',
      subtitle: 'RS7006 & ACACED',
      text: 'Des qualifications professionnelles reconnues par l’État (France Compétences & Ministère de l’Agriculture). Une pratique actualisée selon les dernières avancées en sciences comportementales.',
    },
    {
      icon: <Home className="w-7 h-7 text-[#3DBDBB]" />,
      title: 'Je viens chez vous',
      subtitle: 'Dans son environnement réel',
      text: 'Mes interventions se réalisent directement à votre domicile sur Meylan et l’agglomération grenobloise. Votre animal garde ses repères familiers, réduisant drastiquement le stress.',
    },
    {
      icon: <Key className="w-7 h-7 text-[#3DBDBB]" />,
      title: 'Vous repartez autonomes',
      subtitle: 'Zéro dépendance',
      text: 'Mon rôle n’est pas d’être indispensable sur des mois, mais de vous transmettre les clés de lecture et la compréhension des besoins de votre animal pour pérenniser vos réussites.',
    },
    {
      icon: <Brain className="w-7 h-7 text-[#3DBDBB]" />,
      title: 'Posture clinique & bienveillante',
      subtitle: 'Ancienne psychologue',
      text: 'Une écoute humaine dénuée de tout jugement moralisateur. Comprendre la dynamique globale de votre foyer pour co-construire des solutions sur-mesure et réalistes.',
    },
  ];

  return (
    <section className="py-20 bg-white border-b border-gray-100">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-[#1B2A4A] mb-4">
            Ce qui rend Anima&apos;ra différent
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Une alliance unique entre rigueur éthologique, pédagogie positive et réelle écoute des humains.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {diffPoints.map((item, index) => (
            <div
              key={index}
              className="p-7 rounded-2xl bg-[#FAFAF7] border border-gray-200/80 hover:border-[#3DBDBB] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white border border-gray-200 flex items-center justify-center mb-6 shadow-xs group-hover:scale-105 transition-transform">
                  {item.icon}
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1B2A4A] mb-1">
                  {item.title}
                </h3>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#3DBDBB] mb-3">
                  {item.subtitle}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.text}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200/60 flex items-center gap-2 text-xs font-medium text-gray-500">
                <CheckCircle2 className="w-4 h-4 text-[#3DBDBB] shrink-0" />
                <span>Engagement qualité garanti</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
