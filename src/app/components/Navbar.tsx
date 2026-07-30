"use client"
import { XMarkIcon, Bars3Icon, MoonIcon, SunIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'

const Navbar = () => {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false)
  const pathname = usePathname()

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const menuItems = [
    { href: "/", label: t('nav.home') },
    { href: "/about", label: t('nav.about') },
    { href: "/projects", label: t('nav.projects') },
    { href: "/contact", label: t('nav.contact') },
  ]
  return (
    <nav className='fixed w-full bg-white/70 dark:bg-dark/70 backdrop-blur-sm z-50 border-b border-gray-400 dark:border-gray-700 shadow-sm transition-colors'>
      <div className='container max-w-7xl mx-auto px-4'>
        {/* desktop menu */}
        <div className='flex items-center justify-between h-16'>
          <Link href='/' className='text-xl font-bold text-primary'>
            YG
          </Link>
          {/* desktop menu */}
          <div className='hidden md:flex items-center space-x-8'>
            {
              menuItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`hover:text-primary transition-colors font-medium ${isActive ? 'text-primary' : ''}`}
                  >
                    {item.label}
                  </Link>
                )
              })
            }

            <LanguageSwitcher />

            <button onClick={toggleTheme} className='p-2 rounded-lg hover:bg-gray-300 hover:text-primary cursor-pointer dark:hover:bg-gray-800 transition-colors'>
              {
                theme === "dark" ? (
                  <SunIcon className='w-5 h-5' />
                ) : (
                  <MoonIcon className='w-5 h-5' />
                )
              }
            </button>
          </div>

          {/* mobile menu button */}
          <button
            onClick={toggleMobileMenu}
            className='md:hidden p-2 rounded-lg hover:bg-gray-500 hover:text-primary dark:hover:bag-gray-800 transition-colors cursor-pointer'
          >
            {
              isMobileMenuOpen ? (<XMarkIcon className='w-6 h-6' />) : (<Bars3Icon className='w-6 h-6' />)
            }
          </button>
        </div>

        {/* mobile menu */}
        {
          isMobileMenuOpen && (
            <div className='md:hidden'>
              <div className="py-4 space-y-4">
                {
                  menuItems.map((item, index) => (
                    <div key={index} onClick={toggleMobileMenu}>
                      <Link href={item.href} className='block py-2 hover:text-primary transition-colors' >
                        {item.label}
                      </Link>
                    </div>
                  ))
                }

                <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                  <div className="py-2">
                    <LanguageSwitcher />
                  </div>
                  <button
                    onClick={toggleTheme}
                    className='flex items-center py-2 hover:text-primary transition-colors w-full'
                  >
                    {theme === "dark" ? (
                      <><SunIcon className='w-5 h-5 mr-2' />Light Mode</>
                    ) : (
                      <><MoonIcon className='w-5 h-5 mr-2' />Dark Mode</>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )
        }
      </div>
    </nav>
  )
}

export default Navbar