import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PaperAirplaneIcon } from '@heroicons/react/24/outline'

const TakeSurvey = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [survey] = useState({
    id: parseInt(id),
    title: 'Customer Satisfaction Survey',
    description: 'Please take a few minutes to complete this survey about your experience with our services.',
    questions: [
      {
        id: 1,
        text: 'How would you rate our service?',
        type: 'single-choice',
        options: ['Excellent', 'Good', 'Average', 'Poor', 'Very Poor'],
        required: true,
      },
      {
        id: 2,
        text: 'Which features do you find most useful? (Select all that apply)',
        type: 'multiple-choice',
        options: ['User Interface', 'Performance', 'Customer Support', 'Pricing', 'Features'],
        required: true,
      },
      {
        id: 3,
        text: 'What improvements would you suggest?',
        type: 'paragraph',
        required: false,
      },
      {
        id: 4,
        text: 'How likely are you to recommend us to others?',
        type: 'rating',
        required: true,
      },
    ],
  })

  const [responses, setResponses] = useState({})
  const [currentQuestion, setCurrentQuestion] = useState(0)

  const handleResponse = (questionId, value) => {
    setResponses({
      ...responses,
      [questionId]: value,
    })
  }

  const handleOptionToggle = (questionId, option) => {
    const currentOptions = responses[questionId] || []
    const newOptions = currentOptions.includes(option)
      ? currentOptions.filter(opt => opt !== option)
      : [...currentOptions, option]
    
    setResponses({
      ...responses,
      [questionId]: newOptions,
    })
  }

  const handleNext = () => {
    if (currentQuestion < survey.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const requiredQuestions = survey.questions.filter(q => q.required)
    const unansweredRequired = requiredQuestions.filter(
      q => !responses[q.id] || (Array.isArray(responses[q.id]) && responses[q.id].length === 0)
    )

    if (unansweredRequired.length > 0) {
      alert('Please answer all required questions before submitting.')
      return
    }

    console.log('Survey responses:', responses)
    alert('Thank you for completing the survey!')
    navigate('/')
  }

  const renderQuestion = (question) => {
    switch (question.type) {
      case 'single-choice':
        return (
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <label
                key={index}
                className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  checked={responses[question.id] === option}
                  onChange={() => handleResponse(question.id, option)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        )

      case 'multiple-choice':
        return (
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <label
                key={index}
                className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={(responses[question.id] || []).includes(option)}
                  onChange={() => handleOptionToggle(question.id, option)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 rounded"
                />
                <span className="text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        )

      case 'paragraph':
        return (
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[150px]"
            placeholder="Enter your response here..."
            value={responses[question.id] || ''}
            onChange={(e) => handleResponse(question.id, e.target.value)}
          />
        )

      case 'short-answer':
        return (
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your answer here..."
            value={responses[question.id] || ''}
            onChange={(e) => handleResponse(question.id, e.target.value)}
          />
        )

      case 'rating':
        return (
          <div className="space-y-4">
            <div className="flex justify-between">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <label key={num} className="flex flex-col items-center">
                  <input
                    type="radio"
                    name={`rating-${question.id}`}
                    checked={responses[question.id] === num}
                    onChange={() => handleResponse(question.id, num)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="mt-1 text-sm text-gray-600">{num}</span>
                </label>
              ))}
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>Very Unlikely</span>
              <span>Very Likely</span>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const progress = ((currentQuestion + 1) / survey.questions.length) * 100

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Question {currentQuestion + 1} of {survey.questions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{survey.title}</h1>
          <p className="text-gray-600">{survey.description}</p>
        </div>

        <div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {survey.questions[currentQuestion].text}
              {survey.questions[currentQuestion].required && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </h2>
            {renderQuestion(survey.questions[currentQuestion])}
          </div>

          <div className="flex justify-between pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className={`px-6 py-2 rounded-md font-medium ${
                currentQuestion === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Previous
            </button>

            {currentQuestion < survey.questions.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
              >
                Next Question
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
              >
                <PaperAirplaneIcon className="h-5 w-5" />
                Submit Survey
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">All Questions</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {survey.questions.map((q, index) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setCurrentQuestion(index)}
              className={`p-3 rounded-lg border text-sm font-medium ${
                currentQuestion === index
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : responses[q.id]
                  ? 'border-green-500 bg-green-50 text-green-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              Q{index + 1}
              {responses[q.id] && (
                <span className="ml-1">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TakeSurvey