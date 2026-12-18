import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import useMediaQuery from '@/hooks/useMediaQuery';
import Reveal, { RevealGroup } from '@/components/Reveal';

const About = () => {
  const { t } = useLanguage();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const focusAreas = t('about.focusList');

  const languages = [
    {
      code: 'ES',
      name: t('about.languagesList.spanish'),
      level: t('about.languagesList.spanishLevel'),
      gradient: 'from-portfolio-1 to-portfolio-2',
    },
    {
      code: 'EN',
      name: t('about.languagesList.english'),
      level: t('about.languagesList.englishLevel'),
      gradient: 'from-portfolio-2 to-portfolio-3',
    },
    {
      code: 'PT',
      name: t('about.languagesList.portuguese'),
      level: t('about.languagesList.portugueseStatus'),
      gradient: 'from-portfolio-3 to-portfolio-4',
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 dark:bg-dark-900 md:py-24"
    >
      {/* Fondo decorativo */}
      <div className="absolute inset-0 bg-pattern-grid opacity-40" />
      {/* Círculos decorativos — ligeros en móvil, completos en desktop */}
      <div className={`absolute rounded-full mix-blend-multiply filter bg-portfolio-1 pointer-events-none ${isDesktop ? 'top-20 right-10 w-[500px] h-[500px] blur-3xl opacity-20 pulse-intense' : 'top-[28%] -right-8 w-36 h-36 blur-xl opacity-10'}`}></div>
      <div className={`absolute rounded-full mix-blend-multiply filter bg-portfolio-2 pointer-events-none ${isDesktop ? 'bottom-10 left-10 w-[450px] h-[450px] blur-3xl opacity-20 pulse-intense' : 'top-[58%] -left-8 w-32 h-32 blur-xl opacity-10'}`} style={isDesktop ? { animationDelay: '1.5s' } : {}}></div>
      <div className={`absolute rounded-full mix-blend-multiply filter bg-gradient-to-br from-portfolio-3 to-portfolio-1 pointer-events-none ${isDesktop ? 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blur-3xl opacity-10 pulse-intense' : 'top-[82%] right-1/4 w-40 h-40 blur-xl opacity-10'}`} style={isDesktop ? { animationDelay: '0.5s' } : {}}></div>

      <RevealGroup className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <Reveal className="mb-14 text-center md:mb-16" delay={0}>
          <h2 className="text-3xl font-bold tracking-tight text-light-900 dark:text-white sm:text-4xl md:text-5xl">
            {t('about.title')}
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-portfolio-1 to-portfolio-2"
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Enfoque */}
          <Reveal className="lg:col-span-2" delay={100}>
            <article className="group relative h-full overflow-hidden rounded-xl border border-light-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-portfolio-1/30 hover:shadow-[0_16px_40px_rgba(17,24,39,0.09)] dark:border-dark-700/80 dark:bg-dark-800/70 dark:hover:border-portfolio-1/50 dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
              <div
                aria-hidden="true"
                className="h-1 w-full bg-gradient-to-r from-portfolio-1 via-portfolio-1/70 to-transparent"
              />

              <div className="p-6 sm:p-8">
                <h3 className="flex items-center gap-3 text-xl font-bold text-light-900 dark:text-white">
                  <span
                    aria-hidden="true"
                    className="h-7 w-1.5 rounded-full bg-gradient-to-b from-portfolio-1 to-portfolio-2"
                  />
                  {t('about.storyTitle')}
                </h3>

                <div className="mt-5 space-y-4 text-base leading-8 text-light-600 dark:text-dark-300">
                  <p className="text-lg font-medium leading-relaxed text-light-800 dark:text-dark-100">
                    {t('about.introLead')}
                  </p>
                  <p>{t('about.introBody')}</p>
                </div>
                {/* 
                <div className="mt-6 border-t border-light-200 pt-5 dark:border-dark-700">
                  <p className="text-sm leading-7 text-light-600 dark:text-dark-300">
                    <strong className="font-semibold text-light-800 dark:text-dark-100">
                      {t('about.beyondTitle')}:
                    </strong>{' '}
                    {t('about.beyondText')}
                  </p>
                </div>
                */}
              </div>
            </article>
          </Reveal>

          {/* Idiomas */}
          <Reveal delay={180}>
            <div className="h-full rounded-xl border border-light-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-portfolio-1/50 dark:border-dark-700/80 dark:bg-dark-800/70 dark:hover:border-portfolio-1/70">
              <h3 className="flex items-center gap-3 text-xl font-bold text-light-900 dark:text-white">
                <span
                  aria-hidden="true"
                  className="h-7 w-1.5 rounded-full bg-gradient-to-b from-portfolio-1 to-portfolio-2"
                />
                {t('about.languagesTitle')}
              </h3>

              <ul className="mt-5 space-y-3">
                {languages.map((language) => (
                  <li
                    key={language.code}
                    className="group flex items-center gap-4 rounded-xl bg-light-50 px-3 py-3 transition-colors duration-200 hover:bg-portfolio-1 dark:bg-dark-800 dark:hover:bg-portfolio-1"
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${language.gradient} text-xs font-bold text-white`}
                    >
                      {language.code}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-light-900 transition-colors duration-200 group-hover:text-white dark:text-white">
                        {language.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-light-500 transition-colors duration-200 group-hover:text-white/80 dark:text-dark-400">
                        {language.level}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Áreas de trabajo */}
        <Reveal className="mt-6" delay={260}>
          <div className="rounded-xl border border-light-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-portfolio-1/50 dark:border-dark-700/80 dark:bg-dark-800/70 dark:hover:border-portfolio-1/70 sm:p-8">
            <h3 className="flex items-center gap-3 text-xl font-bold text-light-900 dark:text-white">
              <span
                aria-hidden="true"
                className="h-7 w-1.5 rounded-full bg-gradient-to-b from-portfolio-1 to-portfolio-2"
              />
              {t('about.focusTitle')}
            </h3>

            <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {focusAreas.map((area, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-portfolio-1"
                  />
                  <p className="text-sm leading-7 text-light-600 dark:text-dark-300">
                    <strong className="font-semibold text-light-900 dark:text-white">
                      {area.title}.
                    </strong>{' '}
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </RevealGroup>
    </section>
  );
};

export default About;
