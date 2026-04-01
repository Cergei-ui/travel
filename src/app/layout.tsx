'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Plane, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Туры', href: '/tours' },
    { label: 'О нас', href: '/about' },
    { label: 'Контакты', href: '/contact' },
  ]

  const isActive = (href: string) => pathname === href

  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: 'Inter, sans-serif' }}>
        <div className="min-h-screen bg-sky-950 text-white">
          {/* Header */}
          <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
              scrolled ? 'bg-sky-950/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
            }`}
          >
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-sky-400 rounded-full flex items-center justify-center"
                  >
                    <Plane className="w-5 h-5 text-sky-950 transform -rotate-45" />
                  </motion.div>
                  <span className="text-xl font-semibold bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">
                    VOYAGE
                  </span>
                </Link>

                <nav className="hidden lg:flex items-center gap-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`text-sm transition-colors ${
                        isActive(item.href)
                          ? 'text-cyan-400'
                          : 'text-sky-300/70 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="flex items-center gap-4">
                  <Link
                    href="/contact"
                    className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-400 to-sky-400 text-sky-950 hover:opacity-90 transition-opacity text-sm rounded-full font-medium"
                  >
                    Подобрать тур
                  </Link>
                  <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="lg:hidden p-2"
                    aria-label="Toggle menu"
                  >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="lg:hidden bg-sky-900 border-t border-sky-800"
                >
                  <nav className="flex flex-col py-6 px-6">
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`py-3 border-b border-sky-800 ${
                          isActive(item.href)
                            ? 'text-cyan-400'
                            : 'text-sky-200 hover:text-cyan-400'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                    <Link
                      href="/contact"
                      onClick={() => setIsMenuOpen(false)}
                      className="mt-4 py-3 bg-gradient-to-r from-cyan-400 to-sky-400 text-sky-950 text-center rounded-full font-medium"
                    >
                      Подобрать тур
                    </Link>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </header>

          {/* Main Content */}
          <main>{children}</main>

          {/* Footer */}
          <footer className="bg-sky-900 border-t border-sky-800">
            <div className="max-w-7xl mx-auto px-6 py-12">
              <div className="grid md:grid-cols-4 gap-8">
                {/* Logo and Description */}
                <div className="md:col-span-2">
                  <Link href="/" className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-sky-400 rounded-full flex items-center justify-center">
                      <Plane className="w-5 h-5 text-sky-950 transform -rotate-45" />
                    </div>
                    <span className="text-xl font-semibold bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">
                      VOYAGE
                    </span>
                  </Link>
                  <p className="text-sky-300/60 text-sm max-w-sm">
                    Создаём незабываемые путешествия по всему миру. 
                    От пляжей Мальдив до горных вершин Альп.
                  </p>
                  <div className="flex gap-4 mt-6">
                    <a href="#" className="w-10 h-10 bg-sky-800 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-colors">
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-sky-800 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-colors">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-sky-800 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-colors">
                      <Twitter className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* Quick Links */}
                <div>
                  <h3 className="font-semibold mb-4">Навигация</h3>
                  <ul className="space-y-2">
                    {navItems.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-sky-300/60 hover:text-cyan-400 transition-colors text-sm"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact Info */}
                <div>
                  <h3 className="font-semibold mb-4">Контакты</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-sky-300/60 text-sm">
                      <Phone className="w-4 h-4 text-cyan-400" />
                      +7 (495) 123-45-67
                    </li>
                    <li className="flex items-center gap-3 text-sky-300/60 text-sm">
                      <Mail className="w-4 h-4 text-cyan-400" />
                      hello@voyage.travel
                    </li>
                    <li className="flex items-center gap-3 text-sky-300/60 text-sm">
                      <MapPin className="w-4 h-4 text-cyan-400" />
                      Москва, ул. Тверская, 1
                    </li>
                  </ul>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="mt-12 pt-8 border-t border-sky-800 flex flex-col md:flex-row justify-between items-center gap-4">
                <span className="text-sky-300/50 text-sm">© 2024 VOYAGE. Все права защищены.</span>
                <div className="flex gap-6 text-sm text-sky-300/50">
                  <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
                  <a href="#" className="hover:text-white transition-colors">Оферта</a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
