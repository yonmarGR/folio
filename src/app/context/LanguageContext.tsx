"use client"

import { createContext, useContext, useEffect, useState } from 'react'

type Language = 'en' | 'es'

interface LanguageContextType {
    language: Language
    setLanguage: (lang: Language) => void
    t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Translations dictionary
const translations = {
    en: {
        // Navbar
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',
        
        // Hero section
        'hero.greeting': 'Hi, I am',
        'hero.role': 'Frontend Developer | UI/UX Enthusiast',
        'hero.description': 'Building amazing web experiences with modern technologies',
        'hero.viewProjects': 'View Projects',
        'hero.contactMe': 'Contact Me',
        
        // Projects section
        'projects.section': 'Featured Projects',
        'projects.greeting': 'My projects',
        'projects.description': 'Here are some of my recent projects. Click on the links to view live demo.',
        'projects.viewCode': 'View Code',
        'projects.liveDemo': 'Live Demo',
        'projects.noProject': 'No projects found for',
        'projects.viewAll': 'View all projects',
        
        // Footer
        'footer.rights': 'All rights reserved',
        
        // About page
        'about.title': 'About Me',
        'about.bio': 'Full Stack Developer focused on creating exceptional web experiences with Next.js 14+ and React 19. Expert at combining intuitive UI/UX design with backends like Django and Postgres. More than a programmer, I am a technology partner helping brands scale with efficient, fast, and user-centric software.',
        'about.education': 'Education',
        'about.experience': 'Experience',
        'about.experience.title1': 'System Specialist',
        'about.experience.title2': 'Information Systems Development',
        'about.experience.title1.activite1': 'Technical support to users and resolution of incidents in implemented web systems, using CakePHP as framework.',
        'about.experience.title1.activite2': 'Developed new programs (creation of institutional id, online registration system) using Nextjs for front-end and Django as back-end.',
        'about.experience.title2.activite1': 'Implemented agile methodologies and unit tests, resulting in significant improvement in code quality, particularly in reducing front-end errors.',
        'about.experience.title2.activite2': 'Developed scripts and tools to automate repetitive tasks, resulting significant reduction of time spent on these activities.',
        'about.degree': 'System Engineer',
        
        // About section
        'skill.title': 'Skills',

        // Contact page
        'contact.title': 'Contact me',
        'contact.subtitle': 'Get In Touch',
        'contact.description': 'I am always open to discussing or create opportunities to be part of new projects.',
        'contact.name': 'Name',
        'contact.email': 'Email',
        'contact.location': 'Location',
        'contact.message': 'Message',
        'contact.send': 'Send Message',
        'contact.sending': 'Sending...',
        'contact.success': 'Message sent successfully!',
        'contact.error': 'Failed to send message. Please try again.',

        // Projects page filters
        'projects.filter.all': 'All',
        'projects.filter.react': 'React 19',
        'projects.filter.nextjs': 'Next.js',
        'projects.filter.typescript': 'TypeScript',
        'projects.filter.tailwind': 'Tailwind CSS',
        'projects.filter.css': 'CSS3',

         // Project descriptions (English)
        'project.invoice.desc': 'A full-stack PDF invoice creation built with Next.js, TypeScript, Tailwind CSS and PrismaORM',
        'project.weather.desc': 'Weather information app with API integration, built with Next.js and Tailwind CSS',
        'project.memory.desc': 'Interactive memory card game built with React 19 and CSS',
        'project.crypto.desc': 'Cryptocurrency information app with real-time API data, built with React 19 and CSS',

        // Project titles
        'project.invoice.title': 'Invoice',
        'project.weather.title': 'Weather Info',
        'project.memory.title': 'Memory Card',
        'project.crypto.title': 'Crypto Info',

        // Not found
        'notFound.title': 'Page Not Found',
        'notFound.description': 'The page you are looking for does not exist or has been moved.',
        'notFound.back': 'Go Back',
        'notFound.message': 'Redirecting to main in',
    },
    es: {
        // Navbar
        'nav.home': 'Inicio',
        'nav.about': 'Sobre Mí',
        'nav.projects': 'Proyectos',
        'nav.contact': 'Contacto',
        
        // Hero section
        'hero.greeting': 'Hola, soy',
        'hero.role': 'Desarrollador Frontend  | UI/UX Apasionado',
        'hero.description': 'Creando experiencias web increíbles con tecnologías modernas',
        'hero.viewProjects': 'Ver Proyectos',
        'hero.contactMe': 'Contáctame',
        
        // Projects section
        'projects.section': 'Proyectos Destacados',
        'projects.greeting': 'Mis proyectos',
        'projects.description': 'Algunos de mis proyectos recientes. Haz clic en los enlaces para ver la demostración en directo.',
        'projects.viewCode': 'Ver Código',
        'projects.liveDemo': 'Demo en Vivo',
        'projects.noProject': 'No se encontraron proyectos para',
        'projects.viewAll': 'Ver todos los proyectos',

        
        // Footer
        'footer.rights': 'Todos los derechos reservados',
        
        // About page
        'about.title': 'Sobre Mí',
        'about.bio': 'Desarrollador Full Stack enfocado en crear experiencias web excepcionales con Next.js 14+ y React 19. Experto en unir diseño UI/UX intuitivo con backends como Django y Postgres. Más que un programador, soy un socio tecnológico que ayuda a las marcas a escalar mediante software eficiente, rápido y centrado en el usuario.',
        'about.education': 'Educación',
        'about.experience': 'Experiencia',
        'about.experience.title1': 'Especialista en sistemas',
        'about.experience.title2': 'Desarrollo de sistemas de información',
        'about.experience.title1.activite1': 'Soporte técnico a usuarios y resolución de incidencias en sistemas web implementados, utilizando CakePHP como framework.',
        'about.experience.title1.activite2': 'Desarrollé nuevos programas (creación de identificación institucional, sistema de registro en línea) utilizando Next.js para el front-end y Django para el back-end.',
        'about.experience.title2.activite1': 'Implementé metodologías ágiles y pruebas unitarias, lo que resultó en una mejora significativa de la calidad del código, especialmente en la reducción de errores en el front-end.',
        'about.experience.title2.activite2': 'Desarrollé scripts y herramientas para automatizar tareas repetitivas, lo que redujo considerablemente el tiempo dedicado a estas actividades.',
        'about.degree': 'Ingeniero de Sistemas',

        // About section
        'skill.title': 'Habilidades',

        // Contact page
        'contact.title': 'Contacto',
        'contact.subtitle': 'Ponte en Contacto',
        'contact.description': 'Siempre estoy abierto a conversar o crear oportunidades para formar parte de nuevos proyectos.',
        'contact.name': 'Nombre',
        'contact.email': 'Correo Electrónico',
        'contact.location': 'Ubicación',
        'contact.message': 'Mensaje',
        'contact.send': 'Enviar Mensaje',
        'contact.sending': 'Enviando...',
        'contact.success': '¡Mensaje enviado con éxito!',
        'contact.error': 'Error al enviar el mensaje. Por favor intenta nuevamente.',

        // Projects page filters
        'projects.filter.all': 'Todos',
        'projects.filter.react': 'React 19',
        'projects.filter.nextjs': 'Next.js',
        'projects.filter.typescript': 'TypeScript',
        'projects.filter.tailwind': 'Tailwind CSS',
        'projects.filter.css': 'CSS3',

         // Project descriptions 
        'project.invoice.desc': 'Creación de facturas PDF full-stack construido con Next.js, TypeScript, Tailwind CSS y PrismaORM',
        'project.weather.desc': 'Aplicación de información meteorológica con integración de API, construida con Next.js y Tailwind CSS',
        'project.memory.desc': 'Juego interactivo de memoria construido con React 19 y CSS',
        'project.crypto.desc': 'Aplicación de información de criptomonedas con datos API en tiempo real, construida con React 19 y CSS',
        
        // Project titles
        'project.invoice.title': 'Facturación',
        'project.weather.title': 'Clima Info',
        'project.memory.title': 'Juego de Memoria',
        'project.crypto.title': 'Cripto Info',
        
        // Not found
        'notFound.title': 'Página no encontrada',
        'notFound.description': 'La página que busca no existe o se ha movido.',
        'notFound.back': 'Volver',
        'notFound.message': 'Redireccionando a la página principal en',
    }
}

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
    const [language, setLanguageState] = useState<Language>('en')
    const [mounted, setMounted] = useState(false)

    const setLanguage = (newLanguage: Language) => {
        setLanguageState(newLanguage)
        localStorage.setItem('language', newLanguage)
        document.documentElement.lang = newLanguage
    }

    // Translation function
    const t = (key: string): string => {
        return translations[language][key as keyof typeof translations.en] || key
    }

    // Initialize language
    useEffect(() => {
        const savedLanguage = localStorage.getItem('language') as Language | null
        const browserLanguage = navigator.language.startsWith('es') ? 'es' : 'en'
        const initialLanguage = savedLanguage || browserLanguage

        setLanguageState(initialLanguage)
        document.documentElement.lang = initialLanguage
        setMounted(true)
    }, [])

    if (!mounted) {
        return null
    }

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }
    
    return context
}