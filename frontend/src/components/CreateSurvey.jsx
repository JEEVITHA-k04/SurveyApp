import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlusIcon, TrashIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

const CreateSurvey = () => {
  const navigate = useNavigate()
  const [survey, setSurvey] = useState({
    title: '',
    description: '',
    questions: [
      {
        id: Date.now(),
        text: '',
        type: 'multiple-choice',
        options: ['', ''],
        required: false,
      },
    ],
  })

  const questionTypes = [
    { value: 'multiple-choice', label: 'Multiple Choice' },
    { value: 'single-choice', label: 'Single Choice' },
    { value: 'short-answer', label: 'Short Answer' },
    { value: 'paragraph', label: 'Paragraph' },
    { value: 'rating', label: 'Rating Scale' },
  ]

  const addQuestion = () => {
    setSurvey({
      ...survey,
      questions: [
        ...survey.questions,
        {
          id: Date.now(),
          text: '',
          type: 'multiple-choice',
          options: ['', ''],
          required: false,
        },
      ],
    })
  }

  const removeQuestion = (id) => {
    if (survey.questions.length > 1) {
      setSurvey({
        ...survey,
        questions: survey.questions.filter(q => q.id !== id),
      })
    }
  }

  const updateQuestion = (id, field, value) => {
    setSurvey({
      ...survey,
      questions: survey.questions.map(q =>
        q.id === id ? { ...q, [field]: value } : q
      ),
    })
  }

  const addOption = (questionId) => {
    setSurvey({
      ...survey,
      questions: survey.questions.map(q =>
        q.id === questionId
          ? { ...q, options: [...q.options, ''] }
          : q
      ),
    })
  }

  const updateOption = (questionId, optionIndex, value) => {
    setSurvey({
      ...survey,
      questions: survey.questions.map(q =>
        q.id === questionId
          ? {
              ...q,
              options: q.options.map((opt, idx) =>
                idx === optionIndex ? value : opt
              ),
            }
          : q
      ),
    })
  }

  const removeOption = (questionId, optionIndex) => {
    setSurvey({
      ...survey,
      questions: survey.questions.map(q =>
        q.id === questionId && q.options.length > 2
          ? {
              ...q,
              options: q.options.filter((_, idx) => idx !== optionIndex),
            }
          : q
      ),
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Survey created:', survey)
    alert('Survey created successfully!')
    navigate('/')
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Create New Survey</h1>
        <p className="text-gray-600 mt-2">Design your survey by adding questions and options</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Survey Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Survey Title *
              </label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter survey title"
                value={survey.title}
                onChange={(e) => setSurvey({ ...survey, title: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[100px]"
                placeholder="Describe what this survey is about"
                value={survey.description}
                onChange={(e) => setSurvey({ ...survey, description: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Questions</h2>
            <button
              type="button"
              onClick={addQuestion}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
            >
              <PlusIcon className="h-4 w-4" />
              Add Question
            </button>
          </div>

          <div className="space-y-6">
            {survey.questions.map((question, qIndex) => (
              <div key={question.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4 flex-1">
                    <span className="text-lg font-medium text-gray-700">
                      Q{qIndex + 1}
                    </span>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your question"
                      value={question.text}
                      onChange={(e) => updateQuestion(question.id, 'text', e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeQuestion(question.id)}
                    className="ml-4 text-red-600 hover:text-red-800"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Question Type
                    </label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={question.type}
                      onChange={(e) => updateQuestion(question.id, 'type', e.target.value)}
                    >
                      {questionTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {['multiple-choice', 'single-choice'].includes(question.type) && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Options
                      </label>
                      <div className="space-y-2">
                        {question.options.map((option, optIndex) => (
                          <div key={optIndex} className="flex items-center gap-2">
                            <input
                              type="text"
                              required
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder={`Option ${optIndex + 1}`}
                              value={option}
                              onChange={(e) =>
                                updateOption(question.id, optIndex, e.target.value)
                              }
                            />
                            {question.options.length > 2 && (
                              <button
                                type="button"
                                onClick={() => removeOption(question.id, optIndex)}
                                className="text-red-600 hover:text-red-800 p-2"
                              >
                                <TrashIcon className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => addOption(question.id)}
                          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mt-2"
                        >
                          <PlusIcon className="h-4 w-4" />
                          Add Option
                        </button>
                      </div>
                    </div>
                  )}

                  {question.type === 'rating' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Rating Scale (1-10)
                      </label>
                      <div className="flex items-center gap-4">
                        <span className="text-gray-600">1 (Poor)</span>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full"></div>
                        <span className="text-gray-600">10 (Excellent)</span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id={`required-${question.id}`}
                      checked={question.required}
                      onChange={(e) =>
                        updateQuestion(question.id, 'required', e.target.checked)
                      }
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label
                      htmlFor={`required-${question.id}`}
                      className="ml-2 text-sm text-gray-700"
                    >
                      This question is required
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="bg-white text-gray-700 px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
          >
            <CheckCircleIcon className="h-5 w-5" />
            Create Survey
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateSurvey