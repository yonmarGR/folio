"use client";

import { motion } from "framer-motion";
import {
  cardHoverSmall,
  fadeIn,
  fadeInDown,
  fadeInUp,
  staggerContainer,
} from "@/utils/animation";
import { useLanguage } from "../context/LanguageContext";
import Skills from "../components/Skills";

const AboutPage = () => {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/5">
      <div className="container max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-4"
          >
            <motion.h1
              className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold"
              {...fadeInDown}
            >
              {t('about.title')}
            </motion.h1>
          </motion.div>

          <motion.p
            className="text-lg text-muted-foreground max-w-3xl mx-auto text-center mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {t('about.bio')}
          </motion.p>
        </motion.div>

        {/* Bio section */}

        {/* Skills section */}
        <Skills />

        {/* Experiences section */}
          <motion.section
          className="mb-16"
          {...fadeIn}
          transition={{ delay: 0.4 }}
          >
            <motion.h2 className="section-title" {...fadeInUp}>
              {t('about.experience')}
            </motion.h2>

            <motion.div
              className="max-w-3xl mx-auto space-y-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <motion.div
                className="bg-white dark:bg-dark/50 p-6 rouded-lg shadow-md"
                variants={fadeInUp}
                {...cardHoverSmall}
              >
                <h3 className="text-xl font-semibold mb-2">
                  {t('about.experience.title1')}
                </h3>
                <p className="text-primary mb-2">Superintendencia de la Actividad Aseguradora-(SUDEASEG). Sep. 2019 - Feb. 2025</p>
                <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                  <li>
                    {t('about.experience.title1.activite1')}
                  </li>
                  <li>
                    {t('about.experience.title1.activite2')}
                  </li>
                </ul>
              </motion.div>

              <motion.div
                className="bg-white dark:bg-dark/50 p-6 rouded-lg shadow-md"
                variants={fadeInUp}
                {...cardHoverSmall}
              >
                <h3 className="text-xl font-semibold mb-2">
                  {t('about.experience.title2')}
                </h3>
                <p className="text-primary mb-2">Superintendencia Nacional de Valores (SUNAVAL). Jan - Sep. 2019</p>
                <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                  <li>
                    {t('about.experience.title2.activite1')}
                  </li>
                  <li>
                    {t('about.experience.title2.activite2')}
                  </li>
                </ul>
              </motion.div>
            </motion.div>
          </motion.section>
        {/* Education section */}
        <motion.section
          className="mb-16"
          {...fadeIn}
          transition={{ delay: 0.6 }}
        >
          <motion.h2 className="section-title" {...fadeInUp}>
            {t('about.education')}
          </motion.h2>

          <motion.div
            className="max-w-3xl mx-auto space-y-8"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.div
              className="bg-white dark:bg-dark/50 p-6 rouded-lg shadow-md"
              variants={fadeInUp}
              {...cardHoverSmall}
            >
              <h3 className="text-xl font-semibold mb-2">
                {t('about.degree')}
              </h3>
              <p className="text-primary mb-2">
                Instituto Universitario Politécnico 
                ¨Santiago Mariño¨ (2019)
              </p>
              
            </motion.div>
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
};

export default AboutPage;
