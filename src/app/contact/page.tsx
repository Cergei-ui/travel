'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageCircle } from 'lucide-react'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const contactInfo = [
    { 
      icon: Phone, 
      title: 'Телефон', 
      value: '+7 (495) 123-45-67',
      link: 'tel:+74951234567',
      description: 'Звоните с 9:00 до 21:00'
    },
    { 
      icon: Mail, 
      title: 'Email', 
      value: 'hello@voyage.travel',
      link: 'mailto:hello@voyage.travel',
      description: 'Ответим в течение часа'
    },
    { 
      icon: MapPin, 
      title: 'Офис', 
      value: 'Москва, ул. Тверская, 1',
      link: '#map',
      description: 'Бизнес-центр, офис 501'
    },
    { 
      icon: Clock, 
      title: 'Режим работы', 
      value: 'Пн-Вс: 9:00-21:00',
      link: '#',
      description: 'Без выходных'
    },
  ]

  const tourTypes = [
    { value: 'beach', label: 'Пляжный отдых' },
    { value: 'excursion', label: 'Экскурсионные туры' },
    { value: 'ski', label: 'Горные лыжи' },
    { value: 'shopping', label: 'Шоп-туры' },
    { value: 'cruise', label: 'Круизы' },
    { value: 'other', label: 'Другое' },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-950 via-sky-900 to-sky-950" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-cyan-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-sky-500 rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-cyan-400 text-sm tracking-wider font-medium">Контакты</span>
            <h1 className="text-4xl sm:text-5xl font-bold mt-4">
              Свяжитесь
              <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent"> с нами</span>
            </h1>
            <p className="text-sky-200/60 mt-6 text-lg">
              Готовы обсудить ваше следующее путешествие? Оставьте заявку или позвоните нам — 
              мы всегда рады помочь.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 -mt-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactInfo.map((info, i) => (
              <motion.a
                key={i}
                href={info.link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-sky-900/50 backdrop-blur-sm rounded-xl p-6 border border-sky-800 hover:border-cyan-500/50 transition-colors group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400/20 to-sky-400/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <info.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="font-medium text-sm text-sky-300/60">{info.title}</h3>
                <p className="font-semibold mt-1">{info.value}</p>
                <p className="text-xs text-sky-300/40 mt-2">{info.description}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Form and Map */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-sky-900/30 rounded-2xl p-8 border border-sky-800">
                <div className="flex items-center gap-3 mb-6">
                  <MessageCircle className="w-6 h-6 text-cyan-400" />
                  <h2 className="text-2xl font-bold">Оставить заявку</h2>
                </div>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-sky-400 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-8 h-8 text-sky-950" />
                    </div>
                    <h3 className="text-xl font-bold">Заявка отправлена!</h3>
                    <p className="text-sky-300/60 mt-2">
                      Наш менеджер свяжется с вами в течение 30 минут
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-6 px-6 py-3 border border-sky-700 hover:bg-sky-800 rounded-lg transition-colors"
                    >
                      Отправить ещё заявку
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">Ваше имя *</label>
                        <input
                          id="name"
                          type="text"
                          placeholder="Иван Иванов"
                          required
                          className="w-full px-4 py-3 bg-sky-900/50 border border-sky-700 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-medium">Телефон *</label>
                        <input
                          id="phone"
                          type="tel"
                          placeholder="+7 (___) ___-__-__"
                          required
                          className="w-full px-4 py-3 bg-sky-900/50 border border-sky-700 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">Email</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="example@mail.ru"
                        className="w-full px-4 py-3 bg-sky-900/50 border border-sky-700 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="tourType" className="text-sm font-medium">Тип тура *</label>
                      <select 
                        id="tourType"
                        required
                        className="w-full px-4 py-3 bg-sky-900/50 border border-sky-700 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
                      >
                        <option value="">Выберите тип отдыха</option>
                        {tourTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="wishes" className="text-sm font-medium">Ваши пожелания</label>
                      <textarea
                        id="wishes"
                        placeholder="Расскажите о ваших пожеланиях: даты, количество человек, бюджет..."
                        rows={4}
                        className="w-full px-4 py-3 bg-sky-900/50 border border-sky-700 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-cyan-400 to-sky-400 text-sky-950 hover:opacity-90 py-4 rounded-lg font-medium transition-opacity disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Отправка...
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          <Send className="w-5 h-5" />
                          ПОДОБРАТЬ ТУР
                        </span>
                      )}
                    </button>

                    <p className="text-xs text-sky-300/40 text-center">
                      Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div id="map" className="bg-sky-900/30 rounded-2xl border border-sky-800 overflow-hidden aspect-square lg:aspect-auto lg:h-full min-h-[400px] relative">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-800/50 to-sky-900/50 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-cyan-400/50 mx-auto mb-4" />
                    <p className="text-sky-300/60">Карта офиса</p>
                    <p className="text-sm text-sky-300/40 mt-2">Москва, ул. Тверская, 1</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ or Additional Info */}
      <section className="py-16 bg-sky-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold">Как с нами связаться</h2>
            <p className="text-sky-300/60 mt-3">Выберите удобный для вас способ</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-sky-900/50 rounded-xl p-6 border border-sky-800 text-center"
            >
              <Phone className="w-8 h-8 text-cyan-400 mx-auto mb-4" />
              <h3 className="font-semibold">Телефон</h3>
              <a href="tel:+74951234567" className="text-cyan-400 hover:underline text-sm mt-2 block">
                +7 (495) 123-45-67
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-sky-900/50 rounded-xl p-6 border border-sky-800 text-center"
            >
              <Mail className="w-8 h-8 text-cyan-400 mx-auto mb-4" />
              <h3 className="font-semibold">Email</h3>
              <a href="mailto:hello@voyage.travel" className="text-cyan-400 hover:underline text-sm mt-2 block">
                hello@voyage.travel
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-sky-900/50 rounded-xl p-6 border border-sky-800 text-center"
            >
              <MessageCircle className="w-8 h-8 text-cyan-400 mx-auto mb-4" />
              <h3 className="font-semibold">WhatsApp</h3>
              <a href="#" className="text-cyan-400 hover:underline text-sm mt-2 block">
                Написать в чат
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
