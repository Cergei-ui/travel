'use client'

import { motion } from 'framer-motion'
import { Compass, Star, Calendar, Users, ArrowRight, Palmtree, Mountain, Building, Sparkles } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function HomePage() {
  const stats = [
    { value: '100+', label: 'Направлений' },
    { value: '15k+', label: 'Туристов' },
    { value: '8', label: 'Лет работы' },
  ]

  const destinations = [
    { 
      name: 'Мальдивы', 
      type: 'Пляжный отдых', 
      price: 'от 95 000 ₽', 
      duration: '7-14 дней',
      image: '/images/travel/maldives.jpg',
      icon: Palmtree
    },
    { 
      name: 'Япония', 
      type: 'Экскурсии', 
      price: 'от 120 000 ₽', 
      duration: '10-14 дней',
      image: '/images/travel/japan.jpg',
      icon: Sparkles
    },
    { 
      name: 'Альпы', 
      type: 'Горные лыжи', 
      price: 'от 85 000 ₽', 
      duration: '7-10 дней',
      image: '/images/travel/alps.jpg',
      icon: Mountain
    },
    { 
      name: 'Дубай', 
      type: 'Шоп-туры', 
      price: 'от 65 000 ₽', 
      duration: '5-7 дней',
      image: '/images/travel/dubai.jpg',
      icon: Building
    },
  ]

  const features = [
    { icon: Compass, title: 'Индивидуальные туры', desc: 'Составим маршрут под ваши желания и бюджет' },
    { icon: Calendar, title: 'Гибкие даты', desc: 'Подберём удобное время вылета для вас' },
    { icon: Users, title: 'Групповые туры', desc: 'Небольшие группы до 12 человек' },
    { icon: Star, title: 'Премиум сервис', desc: 'Отели 4-5* и VIP трансфер' },
  ]

  const reviews = [
    { name: 'Ольга и Андрей', destination: 'Мальдивы', text: 'Лучший медовый месяц! Всё было организовано идеально. Отель превзошёл все ожидания.', rating: 5 },
    { name: 'Семья Ивановых', destination: 'Япония', text: 'Невероятное путешествие! Гид был превосходен. Дети в восторге от токийского Диснейленда.', rating: 5 },
    { name: 'Михаил', destination: 'Альпы', text: 'Отличная организация горнолыжного тура. Инструкторы профессиональные. Рекомендую!', rating: 5 },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center relative overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-sky-950 via-sky-900 to-sky-950" />
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-sky-500 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500 rounded-full blur-3xl opacity-30" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div 
                variants={fadeIn}
                className="flex items-center gap-2 text-cyan-400 text-sm mb-6"
              >
                <Compass className="w-4 h-4" />
                <span>Откройте мир с нами</span>
              </motion.div>
              
              <motion.h1 
                variants={fadeIn}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
              >
                Путешествия,
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">
                  которые меняют жизнь
                </span>
              </motion.h1>
              
              <motion.p 
                variants={fadeIn}
                className="text-sky-200/70 mt-6 text-lg max-w-md"
              >
                Создаём незабываемые путешествия по всему миру. 
                От пляжей Мальдив до горных вершин Альп.
              </motion.p>
              
              <motion.div 
                variants={fadeIn}
                className="flex flex-wrap gap-4 mt-10"
              >
                <Link 
                  href="/tours"
                  className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-sky-400 text-sky-950 rounded-full hover:opacity-90 transition-opacity font-medium flex items-center gap-2"
                >
                  Смотреть туры
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link 
                  href="/contact"
                  className="px-8 py-4 border border-sky-600 rounded-full hover:border-cyan-400 hover:bg-sky-900/30 transition-all"
                >
                  Связаться с нами
                </Link>
              </motion.div>

              <motion.div 
                variants={fadeIn}
                className="flex gap-12 mt-16"
              >
                {stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl font-bold text-cyan-400">{stat.value}</div>
                    <div className="text-sm text-sky-300/50 mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative hidden lg:block"
            >
              <div className="relative w-full aspect-square">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-sky-400/20 rounded-3xl backdrop-blur-sm border border-cyan-400/20" />
                <div className="absolute top-8 left-8 right-8 bottom-8 bg-gradient-to-br from-cyan-400/10 to-sky-400/10 rounded-2xl overflow-hidden relative">
                  <Image
                    src="/images/travel/hero.jpg"
                    alt="Tropical beach"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-cyan-400 to-sky-400 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-sky-950">
                    <div className="text-2xl font-bold">100+</div>
                    <div className="text-xs">туров</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-24 bg-sky-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 text-sm tracking-wider font-medium">Популярные направления</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4">Куда отправиться?</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[3/4] relative overflow-hidden rounded-2xl">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sky-950 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-xs text-cyan-300">{dest.type}</span>
                    <h3 className="text-xl font-bold mt-1">{dest.name}</h3>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-sm text-sky-200/70">{dest.duration}</span>
                      <span className="text-cyan-400 font-bold">{dest.price}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/tours"
              className="inline-flex items-center gap-2 px-8 py-4 border border-sky-600 rounded-full hover:border-cyan-400 hover:bg-sky-900/30 transition-all"
            >
              Все направления
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 text-sm tracking-wider font-medium">Почему мы</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4">Наши преимущества</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-8 bg-sky-900/30 rounded-2xl border border-sky-800 hover:border-cyan-500/30 hover:bg-sky-900/50 transition-all group"
              >
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-cyan-400/20 to-sky-400/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold mt-6">{feature.title}</h3>
                <p className="text-sky-300/60 text-sm mt-2">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-sky-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 text-sm tracking-wider font-medium">Отзывы</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4">Что говорят наши туристы</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-sky-900/50 p-8 rounded-2xl border border-sky-800 hover:border-cyan-500/30 transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-sky-100 italic">&ldquo;{review.text}&rdquo;</p>
                <div className="mt-6 pt-4 border-t border-sky-800">
                  <div className="font-medium">{review.name}</div>
                  <div className="text-sm text-cyan-400">{review.destination}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-sky-500" />
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-white rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white rounded-full blur-3xl" />
            </div>
            
            <div className="relative z-10 py-16 px-8 md:px-16 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-sky-950">
                Готовы к незабываемому путешествию?
              </h2>
              <p className="text-sky-900/70 mt-4 max-w-xl mx-auto">
                Оставьте заявку прямо сейчас и получите персональное предложение со скидкой 10%
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-sky-950 text-white rounded-full hover:bg-sky-900 transition-colors font-medium"
              >
                Подобрать тур
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
