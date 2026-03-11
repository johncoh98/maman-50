'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles, ChevronDown } from 'lucide-react'
import confetti from 'canvas-confetti'
import Image from 'next/image'

// ============================================================================
// HERO
// ============================================================================

function HeaderHero() {
  const audioRef = useRef<HTMLAudioElement>(null)

  const handleHeartClick = async () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {})
    }

    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      if (Date.now() > end) return
      confetti({
        particleCount: 3,
        angle: Math.random() * 360,
        spread: 60,
        origin: { x: Math.random(), y: Math.random() * 0.5 },
        gravity: 0.8,
        ticks: 200,
        decay: 0.95,
        shapes: ['circle'],
        colors: ['#ff69b4', '#ff1493', '#ffd700', '#ffb6c1'],
        scalar: 0.8,
      })
      requestAnimationFrame(frame)
    }

    frame()
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Layered gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50" />

      {/* Decorative blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-rose-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[35%] left-[5%] w-[300px] h-[300px] bg-pink-200/25 rounded-full blur-2xl pointer-events-none" />

      <audio ref={audioRef} src="/petite-fille.mp3" />

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-rose-200 rounded-full px-5 py-2.5 mb-10 shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span className="text-rose-600 font-semibold text-sm tracking-widest uppercase">
            Un jour inoubliable
          </span>
          <Sparkles className="w-4 h-4 text-amber-500" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-playfair text-6xl md:text-8xl font-bold leading-tight mb-3"
        >
          <span className="bg-gradient-to-r from-amber-500 via-rose-500 to-pink-600 bg-clip-text text-transparent">
            Joyeux 50ème
          </span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="font-playfair text-4xl md:text-5xl font-bold text-amber-800 mb-6"
        >
          Anniversaire, Maman
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-lg md:text-xl text-rose-700/70 font-light mb-12 max-w-xl mx-auto leading-relaxed"
        >
          Une journée spéciale pour une femme extraordinaire qui illumine chaque jour de sa présence
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-4 mb-14"
        >
          {[
            { num: '50', label: 'Ans de beauté' },
            { num: '∞', label: 'Amour infini' },
            { num: '1', label: 'Maman unique' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/70 backdrop-blur-sm rounded-2xl px-8 py-5 shadow-sm border border-white/90"
            >
              <div className="font-playfair text-3xl font-bold bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-transparent">
                {stat.num}
              </div>
              <div className="text-sm text-amber-700 font-medium mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Floating emojis */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex justify-center gap-5 text-3xl"
        >
          {['🌸', '💐', '✨', '🎂', '👑'].map((emoji, i) => (
            <motion.span
              key={emoji}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2 + i * 0.4, repeat: Infinity, delay: i * 0.15 }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-rose-400"
      >
        <span className="text-xs font-semibold tracking-widest uppercase">Découvrir</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>

      {/* FAB Heart */}
      <motion.button
        onClick={handleHeartClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-gradient-to-br from-rose-500 to-red-600 rounded-full flex items-center justify-center"
        style={{ boxShadow: '0 8px 30px rgba(244, 63, 94, 0.5)' }}
      >
        <Heart className="w-8 h-8 text-white fill-white" />
      </motion.button>
    </section>
  )
}

// ============================================================================
// SECTION DIVIDER
// ============================================================================

function SectionDivider({ emoji }: { emoji: string }) {
  return (
    <div className="flex items-center justify-center py-6 gap-4 bg-white">
      <div className="h-px w-24 bg-gradient-to-r from-transparent to-rose-300" />
      <span className="text-2xl">{emoji}</span>
      <div className="h-px w-24 bg-gradient-to-l from-transparent to-rose-300" />
    </div>
  )
}

// ============================================================================
// QUIZ
// ============================================================================

interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Quel est le plat préféré de maman ?',
    options: ['Côte de bœuf', 'Couscous', 'Bouillabaisse', 'Ratatouille'],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: 'Combien de petits-enfants a maman ?',
    options: ['2', '1', '3', '4'],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: 'Quel est le hobby préféré de maman ?',
    options: ['Jardinage', 'Cuisine', 'Lecture', 'Danse'],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: 'En quelle année maman a-t-elle eu son premier enfant ?',
    options: ['1995', '1992', '1990', '1998'],
    correctAnswer: 2,
  },
  {
    id: 5,
    question: 'Quelle est la fleur préférée de maman ?',
    options: ['Rose', 'Pivoine', 'Orchidée', 'Marguerite'],
    correctAnswer: 0,
  },
]

function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [answered, setAnswered] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const handleAnswer = (index: number) => {
    if (answered) return
    setAnswered(true)
    setSelectedIndex(index)

    if (index === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1)
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ffd700', '#ffed4e', '#ff69b4'],
      })
    }

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setAnswered(false)
        setSelectedIndex(null)
      } else {
        setShowResult(true)
      }
    }, 1500)
  }

  if (showResult) {
    const percentage = Math.round((score / quizQuestions.length) * 100)
    return (
      <section className="min-h-screen bg-gradient-to-b from-amber-50 to-rose-50 flex items-center justify-center px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="text-center max-w-md w-full"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-xl border border-white">
            <div className="text-7xl mb-6">👑</div>
            <h2 className="font-playfair text-3xl font-bold text-amber-900 mb-2">Félicitations !</h2>
            <p className="text-rose-600 mb-6 font-light text-lg">Tu connais bien maman !</p>
            <div className="font-playfair text-6xl font-bold bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-transparent mb-2">
              {score}/{quizQuestions.length}
            </div>
            <p className="text-amber-600 text-sm mb-6">{percentage}% de bonnes réponses</p>
            <div className="w-full bg-rose-100 rounded-full h-3 mb-8 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-3 rounded-full bg-gradient-to-r from-rose-400 to-amber-400"
              />
            </div>
            <button
              onClick={() => {
                setCurrentQuestion(0)
                setScore(0)
                setShowResult(false)
                setAnswered(false)
                setSelectedIndex(null)
              }}
              className="bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white font-bold py-3 px-8 rounded-full transition-all shadow-lg hover:shadow-xl"
            >
              Recommencer ✨
            </button>
          </div>
        </motion.div>
      </section>
    )
  }

  const question = quizQuestions[currentQuestion]

  return (
    <section className="min-h-screen bg-gradient-to-b from-amber-50 to-rose-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-amber-900 mb-2">
            Quiz Familial
          </h2>
          <p className="text-rose-600/70 font-light">Combien tu connais bien maman ?</p>
        </motion.div>

        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-10 shadow-xl border border-white/80"
        >
          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-rose-500">
                Question {currentQuestion + 1} sur {quizQuestions.length}
              </span>
              <span className="text-sm text-amber-600 font-medium">Score : {score}</span>
            </div>
            <div className="w-full bg-rose-100 rounded-full h-2 overflow-hidden">
              <motion.div
                animate={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                transition={{ duration: 0.5 }}
                className="h-2 rounded-full bg-gradient-to-r from-rose-400 to-amber-400"
              />
            </div>
          </div>

          <h3 className="font-playfair text-2xl md:text-3xl font-bold text-amber-900 mb-8 leading-snug">
            {question.question}
          </h3>

          <div className="space-y-3">
            {question.options.map((option, index) => {
              let btnClass =
                'w-full p-4 rounded-2xl font-semibold text-left text-base transition-all border-2 '
              if (!answered) {
                btnClass +=
                  'bg-white hover:bg-rose-50/80 border-rose-100 text-amber-900 hover:border-rose-300 hover:shadow-md cursor-pointer'
              } else if (index === question.correctAnswer) {
                btnClass += 'bg-green-50 border-green-400 text-green-800'
              } else if (index === selectedIndex) {
                btnClass += 'bg-red-50 border-red-300 text-red-700'
              } else {
                btnClass += 'bg-gray-50 border-gray-200 text-gray-400'
              }

              return (
                <motion.button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={answered}
                  whileHover={!answered ? { scale: 1.01 } : {}}
                  whileTap={!answered ? { scale: 0.99 } : {}}
                  className={btnClass}
                >
                  <span className="inline-flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-rose-100 text-rose-600 text-sm font-bold flex items-center justify-center flex-shrink-0">
                      {String.fromCharCode(65 + index)}
                    </span>
                    {option}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ============================================================================
// QUALITIES GALLERY
// ============================================================================

interface Quality {
  id: number
  quality: string
  label: string
  emoji: string
  color: string
  src?: string
  width?: number
  height?: number
}

const qualities: Quality[] = [
  {
    id: 1,
    quality: 'Rayonnante',
    label: 'Ta Beauté',
    emoji: '🌟',
    color: 'from-amber-400 to-yellow-500',
    src: '/img2.jpeg',
    width: 300,
    height: 200,
  },
  {
    id: 2,
    quality: 'Courageuse',
    label: 'Ta Force',
    emoji: '💪',
    color: 'from-rose-400 to-pink-500',
    src: '/img2.jpeg',
    width: 300,
    height: 200,
  },

  {
    id: 3,
    quality: 'Aimante',
    label: 'Ton Cœur',
    emoji: '❤️',
    color: 'from-red-400 to-rose-500',
    src: '/img2.jpeg',
    width: 300,
    height: 200,
  },
  {
    id: 4,
    quality: 'Sage',
    label: 'Ta Sagesse',
    emoji: '🦋',
    color: 'from-indigo-400 to-purple-400',
    src: '/img2.jpeg',
    width: 300,
    height: 200,
  },
]

function QualitiesGallery() {
  const [flipped, setFlipped] = useState<number | null>(null)

  return (
    <section className="min-h-screen bg-gradient-to-b from-rose-50 to-amber-50 px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-amber-900 mb-2">
          Tes Qualités
        </h2>
        <p className="text-rose-600/70 font-light">Clique sur chaque carte pour la découvrir</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {qualities.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: item.id * 0.1 }}
            className="h-72 cursor-pointer perspective"
            onClick={() => setFlipped(flipped === item.id ? null : item.id)}
          >
            <motion.div
              animate={{ rotateY: flipped === item.id ? 180 : 0 }}
              transition={{ duration: 0.6 }}
              className="relative w-full h-full"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front */}
              <div
                className="absolute w-full h-full bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg border border-white/80 flex flex-col items-center justify-center p-6 gap-4"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="w-80 h-60 rounded-2xl bg-gradient-to-br from-rose-100 to-amber-100 flex items-center justify-center shadow-inner">
                  {item.src ? (
                    <Image
                      src={item.src}
                      alt={item.label}
                      width={item.width!}
                      height={item.height!}
                      className="object-cover rounded-2xl"
                    />
                  ) : (
                    <span className="text-4xl">📷</span>
                  )}
                </div>
                <p className="text-amber-700 font-semibold text-sm tracking-wide">
                  Clique pour découvrir ✨
                </p>
              </div>

              {/* Back */}
              <div
                className={`absolute w-full h-full bg-gradient-to-br ${item.color} rounded-3xl shadow-xl flex flex-col items-center justify-center p-6 gap-3`}
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="text-6xl">{item.emoji}</div>
                <h3 className="font-playfair text-3xl font-bold text-white">{item.quality}</h3>
                <p className="text-white/80 font-semibold text-sm tracking-widest uppercase">
                  {item.label}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ============================================================================
// MAMIE CHERIE
// ============================================================================
const granddaughterPhotos = [
  {
    id: 1,
    name: 'Ma Princesse',
    emoji: '👑',
    color: 'from-pink-100 to-rose-200',
    src: '/img3.jpeg',
    width: 400,
    height: 300,
  },
  {
    id: 2,
    name: 'Sourires',
    emoji: '😊',
    color: 'from-amber-100 to-yellow-200',
    src: '/img4.jpeg',
    width: 400,
    height: 300,
  },
  {
    id: 3,
    name: 'Câlins',
    emoji: '🤗',
    color: 'from-purple-100 to-pink-200',
    src: '/img5.jpeg',
    width: 400,
    height: 300,
  },
  {
    id: 4,
    name: 'Moments Magiques',
    emoji: '✨',
    color: 'from-rose-100 to-orange-200',
    src: '/img6.jpeg',
    width: 400,
    height: 300,
  },
]

function MamieCherie() {
  const [kissAnimated, setKissAnimated] = useState<number | null>(null)

  const handleKiss = (id: number) => {
    setKissAnimated(id)
    setTimeout(() => setKissAnimated(null), 800)
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-amber-50 to-rose-50 px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-rose-600 mb-2">
          Mamie Chérie 👶
        </h2>
        <p className="text-amber-700/70 font-light text-lg">
          Les moments magiques avec ta petite fille
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {granddaughterPhotos.map((photo) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: photo.id * 0.1 }}
            className="relative"
          >
            <div
              className={`bg-gradient-to-br ${photo.color} rounded-3xl p-10 shadow-lg border border-white/60 text-center`}
            >
              {photo.src ? (
                <Image
                  src={photo.src}
                  alt={photo.name}
                  width={photo.width}
                  height={photo.height}
                  className="rounded-xl mb-4"
                />
              ) : (
                <div className="text-7xl mb-4">{photo.emoji}</div>
              )}
            </div>
            <div className="flex justify-center mt-4 relative">
              <motion.button
                onClick={() => handleKiss(photo.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-rose-400 to-pink-500 text-white font-bold py-2.5 px-7 rounded-full shadow-md transition-all hover:shadow-lg"
              >
                Envoyer un bisou 💋
              </motion.button>
              {kissAnimated === photo.id && (
                <motion.div
                  initial={{ y: 0, opacity: 1, scale: 1 }}
                  animate={{ y: -80, opacity: 0, scale: 1.5 }}
                  transition={{ duration: 0.8 }}
                  className="absolute text-4xl pointer-events-none"
                >
                  💋
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ============================================================================
// MESSAGES
// ============================================================================

interface Message {
  id: number
  author: string
  relation: string
  content: string
  emoji: string
}

const messages: Message[] = [
  {
    id: 1,
    author: 'Papa',
    relation: 'Ton Amour',
    content:
      'Ma chérie\,Voilà 28 ans que nous marchons main dans la main. Nous avons connu des sommets et traversé des tempêtes, mais nous n\'avons jamais lâché prise et c\'est grâce à toi que nous sommes toujours là, plus unis que jamais. Merci pour ces deux enfants magnifiques qui sont le plus beau fruit de notre persévérance et de notre amour. Ils sont le reflet de tout ce que nous avons réussi ensemble. Aujourd\'hui, je ne fête pas seulement tes 50 ans, je fête la femme incroyable que tu es et la vie magnifique que nous continuons d\'écrire à deux. Je t\'aime, hier, aujourd\'hui et pour toutes les années à venir',
    emoji: '💕',
  },
  {
    id: 2,
    author: 'Prissou',
    relation: 'Ton Amie',
    content:
      "Mazal tov a la meilleur des belles mere et des mamies. Qu\'hachem te garde jusqu\'a 120 ans amen on t\'aime fort",
    emoji: '🌸',
  },
  {
    id: 3,
    author: 'Chloe',
    relation: 'Ta Complice',
    content:
      'Joyeux anniversaire maman sa fais quoi de ce rapproche de la mort ?',
    emoji: '🎉',
  },
  {
    id: 4,
    author: 'John',
    relation: 'Le GOAT',
    content:
      "Maman, tu es une femme extraordinaire. Merci de m'avoir inculquÉ toutes valeurs que je transmettrai. Tu es la meilleure maman du monde. Bon anniversaire, je t'aime.",
    emoji: '🎂',
  },
]

function MessagesSection() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-rose-50 to-amber-50 px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-amber-900 mb-2">
          Messages d&apos;Amour
        </h2>
        <p className="text-rose-600/70 font-light">Des mots venus du cœur</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: msg.id * 0.1 }}
            className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/80 hover:shadow-xl transition-shadow flex flex-col gap-4"
          >
            <div className="text-6xl text-rose-200 leading-none font-serif select-none">&ldquo;</div>
            <p className="text-amber-800 leading-relaxed italic text-lg flex-1">{msg.content}</p>
            <div className="flex items-center justify-between pt-4 border-t border-rose-100">
              <div>
                <p className="font-playfair font-bold text-amber-900">{msg.author}</p>
                <p className="text-sm text-rose-500 font-medium">{msg.relation}</p>
              </div>
              <span className="text-3xl">{msg.emoji}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ============================================================================
// FOOTER
// ============================================================================

function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-rose-900 via-pink-900 to-amber-900 text-white px-4 py-20 text-center overflow-hidden">
      {/* Background emojis */}
      <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
        <span className="absolute top-8 left-16 text-8xl">🌸</span>
        <span className="absolute bottom-8 right-16 text-8xl">✨</span>
        <span className="absolute top-16 right-32 text-6xl">💐</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <div className="text-5xl mb-6">❤️</div>
        <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">Je t&apos;aime, Maman</h2>
        <p className="text-rose-200 mb-10 text-lg font-light max-w-md mx-auto leading-relaxed">
          Ce jour est aussi spécial que toi — merci d&apos;être la femme extraordinaire que tu es.
        </p>
        <div className="flex justify-center gap-5 text-3xl">
          {['✨', '💐', '🎉', '👑', '🌸'].map((emoji, i) => (
            <motion.span
              key={emoji}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
            >
              {emoji}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </footer>
  )
}

// ============================================================================
// PAGE PRINCIPALE
// ============================================================================

export default function Home() {
  return (
    <main className="bg-white overflow-hidden">
      <HeaderHero />
      <SectionDivider emoji="🎂" />
      <QualitiesGallery />
      <SectionDivider emoji="💕" />
      <MamieCherie />
      <SectionDivider emoji="💌" />
      <MessagesSection />
      <Footer />
    </main>
  )
}
