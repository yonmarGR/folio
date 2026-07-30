"use client"

import { useLanguage } from '@/app/context/LanguageContext'
import { GlobeAltIcon } from '@heroicons/react/24/outline'
import { useState, useEffect, useRef } from 'react'

const LanguageSwitcher = () => {
    const { language, setLanguage } = useLanguage()
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const languages = [
        { code: 'en', name: 'English' },
        { code: 'es', name: 'Español' }
    ]

    const currentLanguage = languages.find(lang => lang.code === language)

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-800 transition-colors cursor-pointer flex items-center gap-2"
                aria-label="Switch language"
            >
                <GlobeAltIcon className="w-5 h-5" />
                <span className="hidden sm:inline text-sm">
                    {currentLanguage?.name}
                </span>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => {
                                setLanguage(lang.code as 'en' | 'es')
                                setIsOpen(false)
                            }}
                            className={`w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2 ${
                                language === lang.code ? 'bg-gray-100 dark:bg-gray-700 text-primary' : ''
                            }`}
                        >
                            
                            <span>{lang.name}</span>
                            {language === lang.code && (
                                <span className="ml-auto text-primary">✓</span>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default LanguageSwitcher