'use client'

import { motion } from 'framer-motion'
import { Compass, Heart, Shield, Users, Award, Globe, Star, CheckCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export default function AboutPage() {
  const values = [
    { icon: Heart, title: 'Страсть к путешествиям', desc: 'Мы любим то, что делаем, и это отражается в каждом туре' },
    { icon: Shield, title: 'Надёжность', desc: 'Безопасность и комфорт — наши главные приоритеты' },
    { icon: Users, title: 'Команда профессионалов', desc: 'Опытные гиды и менеджеры с многолетним стажем' },
    { icon: Globe, title: 'Глобальный охват', desc: 'Работаем с направлениями по всему миру' },
  ]

  const team = [
    { 
      name: 'Анна Петрова', 
      role: 'Основатель и CEO', 
      description: '15 лет в туризме, посетила более 50 стран',
      gradient: 'from-pink-500 to-rose-600'
    },
    { 
      name: 'Михаил Сидоров', 
      role: 'Директор по развитию', 
      description: 'Эксперт по азиатским направлениям',
      gradient: 'from-cyan-500 to-blue-600'
    },
    { 
      name: 'Елена Козлова', 
      role: 'Руководитель отдела туров', 
      description: 'Специалист по европейским курортам',
      gradient: 'from-purple-500 to-violet-600'
    },
    { 
      name: 'Дмитрий Волков', 
      role: 'Главный гид', 
      description: 'Историк, проводит экскурсии по всему миру',
      gradient: 'from-amber-500 to-orange-600'
    },
  ]

  const achievements = [
    { number: '8+', label: 'Лет на рынке' },
    { number: '15 000+', label: 'Довольных туристов' },
    { number: '100+', label: 'Направлений' },
    { number: '50+', label: 'Партнёров' },
  ]

  const whyUs = [
    'Индивидуальный подход к каждому клиенту',
    'Тщательно проверенные отели и маршруты',
    'Поддержка 24/7 во время путешествия',
    'Гибкие условия бронирования',
    'Честные цены без скрытых платежей',
    'Эксклюзивные партнёрские скидки',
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
            <span className="text-cyan-400 text-sm tracking-wider font-medium">О компании</span>
            <h1 className="text-4xl sm:text-5xl font-bold mt-4">
              Создаём
              <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent"> незабываемые путешествия</span>
            </h1>
            <p className="text-sky-200/60 mt-6 text-lg">
              VOYAGE — это команда профессионалов, влюблённых в путешествия. 
              Мы создаём не просто туры, а истории, которые останутся с вами навсегда.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-cyan-400 text-sm tracking-wider font-medium">Наша история</span>
              <h2 className="text-3xl font-bold mt-4">
                От мечты к реальности
              </h2>
              <div className="space-y-4 mt-6 text-sky-200/70">
                <p>
                  VOYAGE был основан в 2016 году группой энтузиастов, объединённых одной мечтой — 
                  показать людям красоту нашего мира. Начав с небольших групповых туров, 
                  мы выросли в компанию с мировым охватом.
                </p>
                <p>
                  За 8 лет работы мы организовали более 15 000 путешествий, 
                  каждое из которых было тщательно спланировано с учётом индивидуальных пожеланий наших клиентов.
                </p>
                <p>
                  Сегодня VOYAGE — это команда из 30 профессионалов, офисы в Москве и Санкт-Петербурге, 
                  и партнёры по всему миру.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square relative rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-sky-400/20" />
                <Image
                  src="/images/travel/hero.jpg"
                  alt="Travel adventure"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gradient-to-br from-cyan-400 to-sky-400 rounded-2xl flex items-center justify-center">
                <div className="text-center text-sky-950">
                  <Award className="w-8 h-8 mx-auto mb-1" />
                  <div className="text-xs font-medium">Лучшая</div>
                  <div className="text-xs">турагенция 2023</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-sky-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6"
              >
                <div className="text-4xl font-bold text-cyan-400">{item.number}</div>
                <div className="text-sm text-sky-300/60 mt-2">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 text-sm tracking-wider font-medium">Миссия и ценности</span>
            <h2 className="text-3xl font-bold mt-4">Что нами движет</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-sky-900/30 rounded-2xl p-8 border border-sky-800 hover:border-cyan-500/30 transition-colors text-center"
              >
                <div className="w-14 h-14 mx-auto bg-gradient-to-br from-cyan-400/20 to-sky-400/20 rounded-xl flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold mt-6">{value.title}</h3>
                <p className="text-sky-300/60 text-sm mt-2">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-sky-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 text-sm tracking-wider font-medium">Наша команда</span>
            <h2 className="text-3xl font-bold mt-4">Люди, которые создают магию</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-sky-900/50 rounded-2xl overflow-hidden border border-sky-800 hover:border-cyan-500/30 transition-colors"
              >
                <div className={`aspect-square relative bg-gradient-to-br ${member.gradient}`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Users className="w-20 h-20 text-white/20" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <div className="text-cyan-400 text-sm mt-1">{member.role}</div>
                  <p className="text-sky-300/60 text-sm mt-3">{member.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-cyan-400 text-sm tracking-wider font-medium">Почему мы</span>
              <h2 className="text-3xl font-bold mt-4">
                6 причин выбрать VOYAGE
              </h2>
              <div className="mt-8 space-y-4">
                {whyUs.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span className="text-sky-200/80">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-cyan-500 to-sky-500 rounded-2xl p-8 md:p-12">
                <div className="flex items-center gap-3 mb-6">
                  <Star className="w-8 h-8 text-sky-950" />
                  <span className="text-2xl font-bold text-sky-950">4.9/5</span>
                </div>
                <p className="text-sky-900/80 text-lg mb-6">
                  Средняя оценка наших клиентов на основе более 2000 отзывов
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-sky-950 text-white rounded-full hover:bg-sky-900 transition-colors font-medium"
                >
                  Присоединяйтесь к нам
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
