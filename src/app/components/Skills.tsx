"use client";

import { skills } from "@/contents/skills";
import { useLanguage } from "../context/LanguageContext";

import { motion } from "framer-motion";
import { cardHoverSmall, fadeInUp, staggerContainer } from "@/utils/animation";
import Image from "next/image";

const Skills = () => {
  const { t } = useLanguage()

  return (
    <section
      className="flex flex-col gap-5 h-full relative overflow-hidden pb-50 py-10"
      style={{ transform: "scale(0.9" }}
    >
      <motion.h2 className="section-title" {...fadeInUp}>
          {t('skill.title')}
      </motion.h2>
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 flex-wrap mt-4 gap-5 mx-auto text-center"
        variants={staggerContainer}
        initial='initial'
        animate='animate'
      >
        {skills.map((skill) => (
          <motion.div
            key={skill.skill_name}
            variants={fadeInUp}
            {...cardHoverSmall}
            className="bg-white dark:bg-dark/50 rounded-lg shadow-md p-6"
          >
              <Image
                src={skill.image}
                alt={skill.skill_name}
                width={100}
                height={100}
                className="mb-4 w-32 h-32 object-cover ring-2"
              />
            <motion.h3
              {...fadeInUp}
              transition={{delay: 0.3}}
              className="text-xl font-semibold mb-2 hover:text-primary transition text-center"
            >
              {skill.skill_name}
            </motion.h3>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};








export default Skills;
