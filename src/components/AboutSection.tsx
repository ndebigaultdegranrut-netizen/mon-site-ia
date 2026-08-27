import React from 'react';
import { Award, ShieldCheck, Mountain, CheckCircle2, Sparkles, Quote } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="a-propos" className="py-24 px-6 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Centered Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-[#1B2A4A] leading-tight mb-4">
            Faisons connaissance : l&apos;alliance de la rigueur et de l&apos;écoute
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Une approche humaine, scientifique et bienveillante pour construire une relation complice et apaisée avec votre compagnon.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Profile Card with Credentials (Sticky on large screens) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1B2A4A] via-[#22375C] to-[#141F36] p-7 text-white shadow-xl border border-white/10">
              <div className="absolute -top-12 -right-12 w-44 h-44 bg-[#3DBDBB]/20 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 space-y-5">
                <div>
                  <span className="text-xs uppercase font-bold tracking-widest text-[#3DBDBB]">Fondatrice Anima&apos;ra</span>
                  <h3 className="font-serif text-3xl font-bold text-white mt-1">Nadège</h3>
                  <p className="text-gray-300 text-xs mt-1 leading-relaxed">
                    Éducatrice Comportementaliste Chien &amp; Chat
                  </p>
                </div>

                <div className="space-y-3.5 text-xs text-gray-200 border-t border-white/15 pt-5">
                  <div className="flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-[#3DBDBB] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-semibold">Certification RS7006</strong>
                      <span className="text-gray-300">« Techniques d&apos;éducation et de modification comportementale canines » (France Compétences)</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-[#3DBDBB] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-semibold">Attestation ACACED</strong>
                      <span className="text-gray-300">Chien &amp; Chat (Ministère de l&apos;Agriculture)</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#3DBDBB] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-semibold">Assurance RC Pro Hiscox</strong>
                      <span className="text-gray-300">N° Contrat : HSXIN320080064A</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Mountain className="w-4 h-4 text-[#3DBDBB] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-semibold">Meylan &amp; Agglomération</strong>
                      <span className="text-gray-300">Interventions à domicile &amp; extérieurs</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Complete Interview / Narrative */}
          <div className="lg:col-span-8 space-y-6 text-gray-700">
            {/* QA Item 1: Grenobloise & Sport */}
            <div className="p-6 rounded-3xl bg-[#FAFAF7] border border-gray-200/90 shadow-2xs hover:border-[#3DBDBB]/40 transition-colors">
              <h3 className="font-serif text-lg md:text-xl font-bold text-[#1B2A4A] mb-3">
                Une Grenobloise ?
              </h3>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Tout à fait et fière de l&apos;être !
              </p>
              <div className="mt-4 pt-4 border-t border-gray-200/60">
                <h4 className="font-serif text-base font-bold text-[#1B2A4A] mb-2">
                  Du coup, quelqu&apos;un qui aime la montagne, la nature et bouger ?
                </h4>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                  Clairement. Randonnée, running, musculation, hyrox... Le sport fait partie de mon quotidien. Et au fond, ça en dit beaucoup sur ma façon de travailler : <strong>régularité, patience, respect du rythme de chacun</strong>. Aucun progrès durable ne se construit dans la précipitation, que ce soit dans le domaine sportif ou avec les animaux.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200/60">
                <h4 className="font-serif text-base font-bold text-[#1B2A4A] mb-1">
                  Une passionnée des animaux alors ?
                </h4>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                  Sans surprise, oui !
                </p>
              </div>
            </div>

            {/* QA Item 2: Parcours Psychologue */}
            <div className="p-6 rounded-3xl bg-[#FAFAF7] border border-gray-200/90 shadow-2xs hover:border-[#3DBDBB]/40 transition-colors">
              <h3 className="font-serif text-lg md:text-xl font-bold text-[#1B2A4A] mb-3">
                Vous avez toujours été éducatrice canine ?
              </h3>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Pas du tout.
              </p>

              <div className="mt-4 pt-4 border-t border-gray-200/60 space-y-3 text-sm md:text-base text-gray-700 leading-relaxed">
                <p>
                  <strong className="text-[#1B2A4A] font-serif block text-base mb-1">
                    Alors, vous travailliez avec les animaux ?
                  </strong>
                  Même pas. Mais j&apos;ai travaillé avec les humains.
                </p>
                <p>
                  <strong className="text-[#1B2A4A] font-serif block text-base mb-1">
                    Que faisiez-vous dans ce cas ? Puéricultrice ? Vous approchez... Éducatrice de jeunes enfants ? Vous brûlez...
                  </strong>
                  J&apos;étais <strong>psychologue clinicienne</strong>, spécialisée auprès des enfants et adolescents durant plusieurs années dans les services sociaux de l&apos;Isère.
                </p>
              </div>
            </div>

            {/* QA Item 3: Pourquoi changer & cheminement */}
            <div className="p-6 rounded-3xl bg-[#FAFAF7] border border-gray-200/90 shadow-2xs hover:border-[#3DBDBB]/40 transition-colors">
              <h3 className="font-serif text-lg md:text-xl font-bold text-[#1B2A4A] mb-3">
                Pourquoi avoir changé ?
              </h3>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Vaste question. Je dirais : un besoin profond de changement et une passion longtemps mise de côté... Mais je ne regrette rien. Et cette première vie professionnelle m&apos;a beaucoup apporté : <em>l&apos;écoute, la patience, la bienveillance, une posture non-jugeante, l&apos;adaptabilité</em>. Des qualités qui, aujourd&apos;hui, me servent autant avec les animaux qu&apos;avec leurs propriétaires.
              </p>

              <div className="mt-4 pt-4 border-t border-gray-200/60">
                <h4 className="font-serif text-base font-bold text-[#1B2A4A] mb-2">
                  Cela n&apos;a pas dû être facile ?
                </h4>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                  Non, définitivement. Dans mon cas, pas de success story lisse et facile... Ce fut un long cheminement. Changer de vie demande du temps, de la remise en question et beaucoup de travail. Mais c&apos;est ce chemin qui m&apos;a permis de construire quelque chose de solide et de vraiment aligné avec qui je suis. Et je sais, aujourd&apos;hui, pourquoi je fais ce métier, et c&apos;est probablement ce qui me rend aussi investie dans chaque accompagnement.
                </p>
              </div>
            </div>

            {/* QA Item 4: Professionnalisme & Science */}
            <div className="p-6 rounded-3xl bg-[#FAFAF7] border border-gray-200/90 shadow-2xs hover:border-[#3DBDBB]/40 transition-colors">
              <h3 className="font-serif text-lg md:text-xl font-bold text-[#1B2A4A] mb-3">
                Mais du coup, vous êtes bien une professionnelle ?
              </h3>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Absolument ! Je suis éducatrice comportementaliste certifiée : <strong>ACACED et RS7006</strong>. Mon approche et mes techniques sont fondées sur des études scientifiques (<em>éthologie, biologie, neurosciences, sciences de l&apos;apprentissage etc.</em>) avec au cœur le respect du bien-être de l&apos;animal. Je continue à me former régulièrement auprès de professionnels expérimentés. Parce qu&apos;en comportement animal, apprendre ne s&apos;arrête jamais.
              </p>
            </div>

            {/* QA Item 5: Pourquoi chiens & chats */}
            <div className="p-6 rounded-3xl bg-[#FAFAF7] border border-gray-200/90 shadow-2xs hover:border-[#3DBDBB]/40 transition-colors">
              <h3 className="font-serif text-lg md:text-xl font-bold text-[#1B2A4A] mb-3">
                Pourquoi les chiens et les chats ?
              </h3>
              <div className="space-y-3 text-gray-700 leading-relaxed text-sm md:text-base">
                <p>
                  Une première réponse, classique certes, mais bien réelle, ils m&apos;ont accompagnée depuis l&apos;enfance, dans les bons moments comme dans les plus difficiles, et cela a assurément joué un rôle dans ce choix.
                </p>
                <p>
                  Ensuite, je les trouve fascinants. Ils font preuve d&apos;une sensibilité hors du commun sans jamais juger. Ils sont <strong>observateurs, expressifs, empathiques, apaisants, bienveillants...</strong> Ces animaux sont aussi bien capables de souffrir comme de s&apos;épanouir. Ils ont leurs propres personnalités, leurs besoins, leur façon de communiquer, à nous d&apos;apprendre à les déchiffrer. Ils sont presque comme nous, tout en étant radicalement différents. Et c&apos;est précisément cette différence qui m&apos;attire.
                </p>
              </div>
            </div>

            {/* QA Item 6: Méthode de travail */}
            <div className="p-6 rounded-3xl bg-[#FAFAF7] border border-gray-200/90 shadow-2xs hover:border-[#3DBDBB]/40 transition-colors">
              <h3 className="font-serif text-lg md:text-xl font-bold text-[#1B2A4A] mb-3">
                Comment travaillez-vous ?
              </h3>
              <div className="space-y-3 text-gray-700 leading-relaxed text-sm md:text-base">
                <p>
                  Avec une conviction profonde : <strong>les problèmes de comportement sont rarement ce qu&apos;ils semblent être</strong>. Derrière un chien qui tire en laisse, un chat qui griffe ou un animal qui détruit, il y a toujours un message. Apprendre à le décoder, c&apos;est tout le sens de mon travail.
                </p>
                <p>
                  Il s&apos;agit d&apos;un travail d&apos;équipe. Le chien est considéré comme un <strong>partenaire actif et compétent</strong>. L&apos;accent est mis sur la compréhension mutuelle et l&apos;ajustement à l&apos;individu.
                </p>
                <p>
                  J&apos;interviens à domicile et en extérieur, dans le respect du rythme de chaque animal et de chaque famille. <strong>Pas de méthodes coercitives. Pas de solutions miracles.</strong> Juste une approche honnête, douce et efficace.
                </p>
              </div>
            </div>

            {/* QA Item 7: Secteur d'intervention */}
            <div className="p-6 rounded-3xl bg-[#FAFAF7] border border-gray-200/90 shadow-2xs hover:border-[#3DBDBB]/40 transition-colors">
              <h3 className="font-serif text-lg md:text-xl font-bold text-[#1B2A4A] mb-3">
                Où intervenez-vous exactement ?
              </h3>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Là où mes roues me mènent... Principalement autour de Grenoble. La liste exacte des secteurs figure sur la grille tarifaire, mais en cas de doute, posez la question. <em>Je ne mords pas.</em>
              </p>
            </div>

            {/* QA Item 8: Différence & Philosophie */}
            <div className="p-7 rounded-3xl bg-[#1B2A4A] text-white shadow-md border border-[#3DBDBB]/30 relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <h3 className="font-serif text-xl md:text-2xl font-bold text-[#3DBDBB]">
                  Et finalement, en quoi êtes-vous différente ?
                </h3>
                <p className="text-gray-200 leading-relaxed text-sm md:text-base">
                  Honnêtement ? Je ne sais pas si je suis différente. Je ne suis ni une simple passionnée des animaux, ni une professionnelle froide derrière ses diplômes.
                </p>
                <p className="text-white font-medium leading-relaxed text-sm md:text-base">
                  Ce que je sais, c&apos;est ce que j&apos;apporte : <strong>un regard formé, une écoute réelle, et l&apos;envie sincère que ça marche</strong>, pour votre animal, et pour vous.
                </p>
                <div className="pt-4 mt-4 border-t border-white/20">
                  <div className="text-xs uppercase font-bold tracking-widest text-[#3DBDBB] mb-1">
                    Ma philosophie tient en une phrase
                  </div>
                  <div className="font-serif text-xl md:text-2xl text-white italic font-bold">
                    « Accompagner le lien, guider le pas. »
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
