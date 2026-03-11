'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import confetti from 'canvas-confetti'

// ============================================================================
// COMPOSANTS INTERNES
// ============================================================================

// Header Hero avec FAB en forme de cœur
function HeaderHero() {
  const audioRef = useRef<HTMLAudioElement>(null)

  const handleHeartClick = async () => {
    // Jouer l'audio
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => console.log('Audio non disponible'))
    }

    // Trigger confetti/emojis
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
        colors: ['#ff69b4', '#ff1493', '#ff69b4'],
        scalar: 0.8,
      })

      requestAnimationFrame(frame)
    }

    frame()
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-amber-50 via-rose-50 to-amber-50 flex flex-col items-center justify-center px-4 py-12">
      <audio ref={audioRef} src="/audio/petite-fille.mp3" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-amber-900 mb-4">
          Joyeux 50ème
        </h1>
        <h1 className="text-4xl md:text-6xl font-bold text-rose-600 mb-8">
          Anniversaire Maman
        </h1>

        <p className="text-lg md:text-2xl text-amber-800 mb-12 font-light">
          Une journée spéciale pour une femme extraordinaire
        </p>
      </motion.div>

      {/* FAB Cœur flottant */}
      <motion.button
        onClick={handleHeartClick}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-gradient-to-br from-rose-500 to-red-600 rounded-full shadow-2xl flex items-center justify-center hover:shadow-3xl transition-shadow"
      >
        <Heart className="w-8 h-8 text-white fill-white" />
      </motion.button>

      {/* Éléments déco */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="text-4xl mt-12"
      >
        ✨
      </motion.div>
    </section>
  )
}

// Section Quiz Familial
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

  const handleAnswer = (selectedIndex: number) => {
    setAnswered(true)

    if (selectedIndex === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1)

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ffd700', '#ffed4e', '#ffe44d'],
      })
    }

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setAnswered(false)
      } else {
        setShowResult(true)
      }
    }, 1500)
  }

  if (showResult) {
    return (
      <section className="min-h-screen bg-gradient-to-b from-amber-50 to-rose-50 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="text-6xl mb-6">👑</div>
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
            Tu es officiellement la Meilleure Maman du Monde !
          </h2>
          <p className="text-lg text-rose-600 font-semibold mb-6">
            Score: {score} / {quizQuestions.length}
          </p>
          <button
            onClick={() => {
              setCurrentQuestion(0)
              setScore(0)
              setShowResult(false)
              setAnswered(false)
            }}
            className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-8 rounded-full transition-colors"
          >
            Relancer le Quiz
          </button>
        </motion.div>
      </section>
    )
  }

  const question = quizQuestions[currentQuestion]

  return (
    <section className="min-h-screen bg-gradient-to-b from-amber-50 to-rose-50 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="bg-white/70 backdrop-blur rounded-3xl p-6 md:p-10 shadow-lg">
          <div className="mb-6">
            <div className="text-sm font-semibold text-rose-600 mb-2">
              Question {currentQuestion + 1} / {quizQuestions.length}
            </div>
            <div className="w-full bg-amber-200 rounded-full h-2">
              <div
                className="bg-rose-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-amber-900 mb-8">
            {question.question}
          </h3>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <motion.button
                key={index}
                onClick={() => !answered && handleAnswer(index)}
                disabled={answered}
                whileHover={!answered ? { scale: 1.02 } : {}}
                whileTap={!answered ? { scale: 0.98 } : {}}
                className={`w-full p-4 rounded-xl font-semibold text-lg transition-all ${
                  answered
                    ? index === question.correctAnswer
                      ? 'bg-green-200 text-green-900 border-2 border-green-500'
                      : 'bg-gray-100 text-gray-600'
                    : 'bg-gradient-to-r from-amber-100 to-rose-100 text-amber-900 hover:from-amber-200 hover:to-rose-200'
                }`}
              >
                {option}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

// Section Galerie "Tes Qualités"
interface Quality {
  id: number
  quality: string
  label: string
}

const qualities: Quality[] = [
  { id: 1, quality: 'Rayonnante', label: 'Ta Beauté' },
  { id: 2, quality: 'Courageuse', label: 'Ta Force' },
  { id: 3, quality: 'Généreuse', label: 'Ta Bonté' },
  { id: 4, quality: 'Aimante', label: 'Ton Cœur' },
  { id: 5, quality: 'Sage', label: 'Ta Sagesse' },
]

function QualitiesGallery() {
  const [flipped, setFlipped] = useState<number | null>(null)

  return (
    <section className="min-h-screen bg-gradient-to-b from-rose-50 to-amber-50 px-4 py-12">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center text-amber-900 mb-12"
      >
        Tes Qualités
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {qualities.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: item.id * 0.1 }}
            className="h-80 cursor-pointer perspective"
            onClick={() => setFlipped(flipped === item.id ? null : item.id)}
          >
            <motion.div
              initial={false}
              animate={{ rotateY: flipped === item.id ? 180 : 0 }}
              transition={{ duration: 0.6 }}
              className="relative w-full h-full"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front */}
              <div
                className="absolute w-full h-full bg-gradient-to-br from-amber-200 to-rose-200 rounded-2xl shadow-lg overflow-hidden flex items-center justify-center p-4"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="text-center">
                  <div className="w-40 h-40 mx-auto mb-4 bg-gray-300 rounded-xl flex items-center justify-center text-6xl">
                    📷
                  </div>
                  <p className="text-amber-900 font-semibold text-sm">
                    Clique pour découvrir
                  </p>
                </div>
              </div>

              {/* Back */}
              <div
                className="absolute w-full h-full bg-gradient-to-br from-rose-300 to-amber-300 rounded-2xl shadow-lg flex flex-col items-center justify-center p-4"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="text-5xl mb-4">✨</div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {item.quality}
                </h3>
                <p className="text-white text-sm font-semibold">{item.label}</p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// Section "Mamie Chérie"
const granddaughterPhotos = [
  { id: 1, name: 'Ma Princesse', emoji: '👑' },
  { id: 2, name: 'Sourires', emoji: '😊' },
  { id: 3, name: 'Cuddles', emoji: '🤗' },
  { id: 4, name: 'Jeux', emoji: '🎮' },
]

function MamieCherie() {
  const [kissAnimated, setKissAnimated] = useState<number | null>(null)

  const handleKiss = (id: number) => {
    setKissAnimated(id)
    setTimeout(() => setKissAnimated(null), 600)
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-amber-50 to-rose-50 px-4 py-12">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center text-rose-600 mb-4"
      >
        Mamie Chérie 👶💕
      </motion.h2>

      <p className="text-center text-amber-800 text-lg mb-12 font-light">
        Les moments magiques avec ta petite fille
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {granddaughterPhotos.map((photo) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: photo.id * 0.1 }}
            className="text-center"
          >
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl p-8 shadow-lg mb-4">
              <div className="text-8xl mb-4">{photo.emoji}</div>
              <p className="text-xl font-semibold text-rose-700">{photo.name}</p>
            </div>

            <motion.button
              onClick={() => handleKiss(photo.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white font-bold py-2 px-6 rounded-full transition-all shadow-md"
            >
              Envoyer un bisou 💋
            </motion.button>

            {kissAnimated === photo.id && (
              <motion.div
                initial={{ y: 0, opacity: 1 }}
                animate={{ y: -100, opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl mt-2 pointer-events-none"
              >
                💋
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// Section Messages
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
      'Ma chérie Voilà 28 ans que nous marchons main dans la main.Nous avons connu des sommets et traversé des tempêtes, mais nous n\'avons jamais lâché prise et c\'est grâce à toi que nous sommes toujours là, plus unis que jamais. Merci pour ces deux enfants magnifiques qui sont le plus beau fruit de notre persévérance et de notre amour. Ils sont le reflet de tout ce que nous avons réussi ensemble. Aujourd\'hui, je ne fête pas seulement tes 50 ans, je fête la femme incroyable que tu es et la vie magnifique que nous continuons d\'écrire à deux.',
    emoji: '💕',
  },
  {
    id: 2,
    author: 'Clo',
    relation: 'Ta Complice',
    content:
      'Joyeux anniversaire maman sa fais quoi de ce rapproche de la mort ?',
    emoji: '🌸',
  },
  {
    id: 3,
    author: 'Prissou',
    relation: 'Ton amie',
    content:
      '',
    emoji: '🎉',
  },
  {
    id: 4,
    author: 'John',
    relation: 'Le Meilleur',
    content:
      'Maman, tu es une femme extraordinaire. Merci de m\'avoir appris à aimer. Bon anniversaire, je t\'aime.',
    emoji: '🎂',
  },
]

function MessagesSection() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-rose-50 to-amber-50 px-4 py-12">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center text-amber-900 mb-12"
      >
        Messages d'Amour
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: msg.id * 0.1 }}
            className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-6 shadow-lg border-2 border-amber-100 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-amber-900">{msg.author}</h3>
                <p className="text-sm text-rose-600 font-semibold">
                  {msg.relation}
                </p>
              </div>
              <span className="text-3xl">{msg.emoji}</span>
            </div>

            <p className="text-amber-800 leading-relaxed italic">
              &quot;{msg.content}&quot;
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <section className="bg-gradient-to-r from-amber-900 to-rose-900 text-white px-4 py-12 text-center">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold mb-4">Je t'aime, Maman ❤️</h2>
        <p className="text-amber-100 mb-6">Ce jour est aussi spécial que toi</p>
        <div className="text-4xl space-x-4">
          <span>✨</span>
          <span>💐</span>
          <span>🎉</span>
          <span>👑</span>
        </div>
      </motion.div>
    </section>
  )
}

// ============================================================================
// PAGE PRINCIPALE
// ============================================================================

export default function Home() {
  return (
    <main className="bg-white overflow-hidden">
      <HeaderHero />
      <QualitiesGallery />
      <MamieCherie />
      <MessagesSection />
      <Footer />
    </main>
  )
}
