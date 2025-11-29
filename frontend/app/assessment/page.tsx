'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { FaArrowLeft, FaArrowRight, FaCheck } from 'react-icons/fa'
import axios from 'axios'

interface Question {
  id: number
  question: string
  type: 'text' | 'number' | 'select' | 'radio' | 'checkbox'
  options?: string[]
  image?: string
  placeholder?: string
}

const questions: Question[] = [
  {
    id: 1,
    question: "What's your name?",
    type: 'text',
    placeholder: 'Enter your name',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    question: 'How old are you?',
    type: 'number',
    placeholder: 'Enter your age',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    question: 'What is your current weight (kg)?',
    type: 'number',
    placeholder: 'Enter your weight',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  },
  {
    id: 4,
    question: 'What is your height (cm)?',
    type: 'number',
    placeholder: 'Enter your height',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  },
  {
    id: 5,
    question: 'What is your primary fitness goal?',
    type: 'radio',
    options: ['Build Muscle', 'Lose Weight', 'Increase Strength', 'Improve Flexibility', 'General Fitness'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
  },
  {
    id: 6,
    question: 'What is your current fitness level?',
    type: 'radio',
    options: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop',
  },
  {
    id: 7,
    question: 'How many days per week can you commit to training?',
    type: 'radio',
    options: ['2-3 days', '4-5 days', '6 days', '7 days'],
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
  },
  {
    id: 8,
    question: 'How long can you train per session?',
    type: 'radio',
    options: ['30 minutes', '45 minutes', '60 minutes', '90+ minutes'],
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
  },
  {
    id: 9,
    question: 'What time of day do you prefer to workout?',
    type: 'radio',
    options: ['Morning (6-9 AM)', 'Midday (10 AM-2 PM)', 'Afternoon (3-6 PM)', 'Evening (7-10 PM)'],
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
  },
  {
    id: 10,
    question: 'Do you have access to equipment?',
    type: 'radio',
    options: ['No equipment (bodyweight only)', 'Pull-up bar', 'Resistance bands', 'Full home gym'],
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop',
  },
  {
    id: 11,
    question: 'What is your current diet type?',
    type: 'radio',
    options: ['Omnivore', 'Vegetarian', 'Vegan', 'Keto', 'Paleo', 'Flexible'],
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=600&fit=crop',
  },
  {
    id: 12,
    question: 'How many meals do you typically eat per day?',
    type: 'radio',
    options: ['2 meals', '3 meals', '4 meals', '5+ meals'],
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=600&fit=crop',
  },
  {
    id: 13,
    question: 'Do you have any dietary restrictions or allergies?',
    type: 'text',
    placeholder: 'List any restrictions (e.g., nuts, dairy, gluten)',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=600&fit=crop',
  },
  {
    id: 14,
    question: 'What is your activity level outside of workouts?',
    type: 'radio',
    options: ['Sedentary (desk job)', 'Lightly active', 'Moderately active', 'Very active'],
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  },
  {
    id: 15,
    question: 'Do you have any medical conditions or injuries?',
    type: 'text',
    placeholder: 'Please describe (or type "None")',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  },
  {
    id: 16,
    question: 'What calisthenics skills are you interested in? (Select all that apply)',
    type: 'checkbox',
    options: ['Push-ups', 'Pull-ups', 'Muscle-ups', 'Handstand', 'Planche', 'Front Lever', 'Back Lever', 'Human Flag'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
  },
  {
    id: 17,
    question: 'What motivates you most?',
    type: 'radio',
    options: ['Looking better', 'Feeling stronger', 'Achieving skills', 'Health benefits', 'Competition'],
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop',
  },
  {
    id: 18,
    question: 'How do you prefer to track progress?',
    type: 'radio',
    options: ['Photos', 'Measurements', 'Weight', 'Strength gains', 'Skill achievements'],
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
  },
]

export default function AssessmentPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, any>>({})
  const [loading, setLoading] = useState(false)

  const handleAnswer = (value: any) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      handleSubmit()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const response = await axios.post('http://localhost:8000/api/assess', {
        answers,
      })
      // Store results in sessionStorage to avoid URL size limits
      sessionStorage.setItem('assessmentResults', JSON.stringify(response.data))
      router.push('/results')
    } catch (error) {
      console.error('Error submitting assessment:', error)
      alert('Error generating your plan. Please try again.')
      setLoading(false)
    }
  }

  const currentQ = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100
  const canProceed = answers[currentQ.id] !== undefined && answers[currentQ.id] !== ''

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-300">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm text-gray-300">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-blue-400 to-purple-400 h-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="glass-effect rounded-3xl p-8"
          >
            {/* Question Image */}
            {currentQ.image && (
              <div className="mb-6 rounded-2xl overflow-hidden">
                <img
                  src={currentQ.image}
                  alt={currentQ.question}
                  className="w-full h-64 object-cover"
                />
              </div>
            )}

            {/* Question */}
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              {currentQ.question}
            </h2>

            {/* Answer Input */}
            <div className="mb-8">
              {currentQ.type === 'text' && (
                <input
                  type="text"
                  value={answers[currentQ.id] || ''}
                  onChange={(e) => handleAnswer(e.target.value)}
                  placeholder={currentQ.placeholder}
                  className="w-full px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              )}

              {currentQ.type === 'number' && (
                <input
                  type="number"
                  value={answers[currentQ.id] || ''}
                  onChange={(e) => handleAnswer(e.target.value)}
                  placeholder={currentQ.placeholder}
                  className="w-full px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              )}

              {currentQ.type === 'radio' && currentQ.options && (
                <div className="space-y-4">
                  {currentQ.options.map((option, idx) => (
                    <motion.button
                      key={idx}
                      onClick={() => handleAnswer(option)}
                      className={`w-full glass-button p-4 rounded-xl text-left flex items-center justify-between ${
                        answers[currentQ.id] === option ? 'ring-2 ring-blue-400' : ''
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>{option}</span>
                      {answers[currentQ.id] === option && (
                        <FaCheck className="text-blue-400" />
                      )}
                    </motion.button>
                  ))}
                </div>
              )}

              {currentQ.type === 'checkbox' && currentQ.options && (
                <div className="space-y-4">
                  {currentQ.options.map((option, idx) => {
                    const selected = (answers[currentQ.id] || []).includes(option)
                    return (
                      <motion.button
                        key={idx}
                        onClick={() => {
                          const current = answers[currentQ.id] || []
                          const updated = selected
                            ? current.filter((v: string) => v !== option)
                            : [...current, option]
                          handleAnswer(updated)
                        }}
                        className={`w-full glass-button p-4 rounded-xl text-left flex items-center justify-between ${
                          selected ? 'ring-2 ring-blue-400' : ''
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span>{option}</span>
                        {selected && <FaCheck className="text-blue-400" />}
                      </motion.button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between gap-4">
              <button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className={`glass-button px-6 py-3 rounded-xl flex items-center gap-2 ${
                  currentQuestion === 0 ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <FaArrowLeft />
                Previous
              </button>
              <button
                onClick={handleNext}
                disabled={!canProceed || loading}
                className={`glass-button px-6 py-3 rounded-xl flex items-center gap-2 ${
                  !canProceed || loading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {currentQuestion === questions.length - 1 ? (
                  loading ? (
                    'Generating...'
                  ) : (
                    <>
                      Generate Plan
                      <FaCheck />
                    </>
                  )
                ) : (
                  <>
                    Next
                    <FaArrowRight />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

