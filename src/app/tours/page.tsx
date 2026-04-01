'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Palmtree, Mountain, Building, Camera, Clock, Users, Star, ArrowRight, Filter } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

type Category = 'all' | 'beach' | 'excursion' | 'ski' | 'shopping'

export default function ToursPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')

  const categories = [
    { id: 'all' as Category, label: 'Все туры', icon: Filter },
    { id: 'beach' as Category, label: 'Пляжный отдых', icon: Palmtree },
    { id: 'excursion' as Category, label: 'Экскурсии', icon: Camera },
    { id: 'ski' as Category, label: 'Горные лыжи', icon: Mountain },
    { id: 'shopping' as Category, label: 'Шоп-туры', icon: Building },
  ]

  const tours = [
    { 
      id: 1,
      name: 'Мальдивы', 
      type: 'beach', 
      typeName: 'Пляжный отдых',
      price: '95 000 ₽', 
      duration: '7-14 дней',
      groupSize: '2-6 чел',
      rating: 4.9,
      reviews: 128,
      description: 'Райский отдых в водах Индийского океана',
      image: '/images/travel/maldives.jpg',
      highlights: ['Водное бунгало', 'Сноркелинг', 'СПА процедуры']
    },
    { 
      id: 2,
      name: 'Япония', 
      type: 'excursion', 
      typeName: 'Экскурсии',
      price: '120 000 ₽', 
      duration: '10-14 дней',
      groupSize: '4-12 чел',
      rating: 4.8,
      reviews: 89,
      description: 'Погружение в культуру Страны восходящего солнца',
      image: '/images/travel/japan.jpg',
      highlights: ['Токио и Киото', 'Гора Фудзи', 'Традиционные сады']
    },
    { 
      id: 3,
      name: 'Альпы', 
      type: 'ski', 
      typeName: 'Горные лыжи',
      price: '85 000 ₽', 
      duration: '7-10 дней',
      groupSize: '2-8 чел',
      rating: 4.9,
      reviews: 156,
      description: 'Лучшие горнолыжные курорты Европы',
      image: '/images/travel/alps.jpg',
      highlights: ['Инструктор', 'Прокат снаряжения', 'Апре-ски']
    },
    { 
      id: 4,
      name: 'Дубай', 
      type: 'shopping', 
      typeName: 'Шоп-туры',
      price: '65 000 ₽', 
      duration: '5-7 дней',
      groupSize: '2-10 чел',
      rating: 4.7,
      reviews: 234,
      description: 'Шопинг в торговых центрах и на рынках',
      image: '/images/travel/dubai.jpg',
      highlights: ['Торговые центры', 'Золотой рынок', 'Бурдж-Халифа']
    },
    { 
      id: 5,
      name: 'Турция', 
      type: 'beach', 
      typeName: 'Пляжный отдых',
      price: '45 000 ₽', 
      duration: '7-14 дней',
      groupSize: '2-6 чел',
      rating: 4.6,
      reviews: 412,
      description: 'Всё включено на побережье Средиземного моря',
      image: '/images/travel/maldives.jpg',
      highlights: ['Всё включено', 'Пляжи', 'Экскурсии']
    },
    { 
      id: 6,
      name: 'Египет', 
      type: 'beach', 
      typeName: 'Пляжный отдых',
      price: '55 000 ₽', 
      duration: '7-14 дней',
      groupSize: '2-8 чел',
      rating: 4.5,
      reviews: 298,
      description: 'Красное море и древние пирамиды',
      image: '/images/travel/dubai.jpg',
      highlights: ['Дайвинг', 'Пирамиды', 'Круиз по Нилу']
    },
    { 
      id: 7,
      name: 'Таиланд', 
      type: 'beach', 
      typeName: 'Пляжный отдых',
      price: '75 000 ₽', 
      duration: '10-14 дней',
      groupSize: '2-6 чел',
      rating: 4.8,
      reviews: 187,
      description: 'Тропический рай в Юго-Восточной Азии',
      image: '/images/travel/japan.jpg',
      highlights: ['Острова', 'Храмы', 'Массаж']
    },
    { 
      id: 8,
      name: 'Шри-Ланка', 
      type: 'beach', 
      typeName: 'Пляжный отдых',
      price: '70 000 ₽', 
      duration: '10-14 дней',
      groupSize: '2-6 чел',
      rating: 4.7,
      reviews: 145,
      description: 'Чайные плантации и золотые пляжи',
      image: '/images/travel/alps.jpg',
      highlights: ['Чайные плантации', 'Сафари', 'Пляжи']
    },
  ]

  const filteredTours = activeCategory === 'all' 
    ? tours 
    : tours.filter(tour => tour.type === activeCategory)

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
            className="text-center"
          >
            <span className="text-cyan-400 text-sm tracking-wider font-medium">Наши туры</span>
            <h1 className="text-4xl sm:text-5xl font-bold mt-4">
              Найдите своё
              <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent"> идеальное путешествие</span>
            </h1>
            <p className="text-sky-200/60 mt-6 max-w-2xl mx-auto">
              Более 100 направлений по всему миру. Индивидуальные и групповые туры 
              с профессиональными гидами и премиальным сервисом.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-sky-800 sticky top-[72px] z-40 bg-sky-950/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm transition-all ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-cyan-400 to-sky-400 text-sky-950'
                    : 'bg-sky-900/50 border border-sky-700 text-sky-300 hover:border-cyan-400'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTours.map((tour, i) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group bg-sky-900/30 rounded-2xl border border-sky-800 hover:border-cyan-500/30 overflow-hidden transition-all hover:shadow-xl hover:shadow-cyan-500/10"
              >
                {/* Image */}
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={tour.image}
                    alt={tour.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sky-950 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-sky-950/60 backdrop-blur-sm rounded-full text-xs text-cyan-300">
                      {tour.typeName}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 bg-sky-950/60 backdrop-blur-sm rounded-full">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                    <span className="text-xs text-white">{tour.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold">{tour.name}</h3>
                  <p className="text-sky-300/60 text-sm mt-1">{tour.description}</p>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 mt-4 text-sky-300/50 text-xs">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {tour.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {tour.groupSize}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {tour.highlights.map((h, j) => (
                      <span key={j} className="text-xs px-2 py-1 bg-sky-800/50 rounded text-sky-300/70">
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-sky-800">
                    <div>
                      <span className="text-xs text-sky-300/50">от</span>
                      <span className="text-xl font-bold text-cyan-400 ml-1">{tour.price}</span>
                    </div>
                    <Link
                      href="/contact"
                      className="flex items-center gap-1 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      Подробнее
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredTours.length === 0 && (
            <div className="text-center py-20">
              <p className="text-sky-300/60">Туры в этой категории не найдены</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-cyan-500 to-sky-500 rounded-3xl p-8 md:p-12 text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-sky-950">
              Не нашли подходящий тур?
            </h2>
            <p className="text-sky-900/70 mt-3 max-w-xl mx-auto">
              Свяжитесь с нами и мы подберём индивидуальный маршрут специально для вас
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-6 px-8 py-3 bg-sky-950 text-white rounded-full hover:bg-sky-900 transition-colors font-medium"
            >
              Связаться с нами
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
