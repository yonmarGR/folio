"use client";

import { projects } from "@/contents/projects";
import { useLanguage } from "../context/LanguageContext";
import Image from "next/image";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import { cardHoverSmall, fadeInUp, staggerContainer } from "@/utils/animation";

const ProjectsPage = () => {
  const { t } = useLanguage()
  const [selectedTech, setSelectedTech] = useState("All");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  // Get translated projects
  const translatedProjects = useMemo(() => {
    return projects.map(project => ({
      ...project,
      title: t(project.title as string),
      description: t(project.description as string),
    }));
  }, [t]);

  // Technology filter options with translations
  const TECH_CATEGORIES = [
    { key: 'All', label: t('projects.filter.all') },
    { key: 'React 19', label: t('projects.filter.react') },
    { key: 'Next.js', label: t('projects.filter.nextjs') },
    { key: 'TypeScript', label: t('projects.filter.typescript') },
    { key: 'Tailwind CSS', label: t('projects.filter.tailwind') },
    { key: 'CSS3', label: t('projects.filter.css') },
  ];

  const filteredProjects = useMemo(() => {
    if (selectedTech === "All") return translatedProjects;
    return translatedProjects.filter((project) =>
      project.technologies.includes(selectedTech),
    );
  }, [selectedTech, translatedProjects]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/5">
      <div className="container max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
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
            <motion.h1 className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold">
              {t('projects.greeting')}
            </motion.h1>
          </motion.div>
          <motion.p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {t('projects.description')}
          </motion.p>
        </motion.div>

        {/* Filter Chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {TECH_CATEGORIES.map((category) => (
            <motion.button
              key={category.key}
              onClick={() => setSelectedTech(category.key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedTech === category.key
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105'
                  : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
              {category.key !== 'All' && (
                <span className="ml-2 text-xs opacity-75">
                  {translatedProjects.filter(p => p.technologies.includes(category.key)).length}
                </span>
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedTech}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            exit={{ opacity: 0, y: 20 }}
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onHoverStart={() => setHoveredProject(index)}
                onHoverEnd={() => setHoveredProject(null)}
                className="group relative bg-card rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                {...cardHoverSmall}
              >
                {/* Image Container with Overlay */}
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Quick Action Buttons */}
                  <motion.div 
                    className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ y: 20 }}
                    animate={{ y: hoveredProject === index ? 0 : 20 }}
                  >
                    <motion.a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-background/90 backdrop-blur-sm rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaExternalLinkAlt className="h-4 w-4" />
                    </motion.a>
                  </motion.div>
                </div>
                
                <div className="p-6">
                  <motion.h3 
                    className="text-xl font-bold mb-2 group-hover:text-primary transition-colors"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {project.title}
                  </motion.h3>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <motion.span
                        key={tech}
                        className="px-2.5 py-1 bg-primary/10 text-primary rounded-md text-xs font-medium"
                        whileHover={{ scale: 1.05, y: -2 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2.5 py-1 bg-secondary rounded-md text-xs font-medium">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                  
                  {/* Action Links */}
                  <div className="flex gap-4 pt-2 border-t border-border">
                    <motion.a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                      whileHover={{ x: 3 }}
                    >
                      <FaExternalLinkAlt className="h-3.5 w-3.5" />
                      {t('projects.liveDemo')}
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <p className="text-muted-foreground text-lg">
              {t('projects.noProject')} {selectedTech}
            </p>
            <button
              onClick={() => setSelectedTech('All')}
              className="mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              {t('projects.viewAll')}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;