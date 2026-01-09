import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PlusIcon, ChartBarIcon, DocumentTextIcon } from '@heroicons/react/24/outline'

const SurveyList = () => {
  const [surveys] = useState([
    {
      id: 1,
      title: 'Customer Satisfaction Survey',
      description: 'Help us improve our services by sharing your feedback',
      questions: 5,
      responses: 42,
      createdBy: 'Admin',
      createdAt: '2024-01-15',
    },
    {
      id: 2,
      title: 'Product Feedback',
      description: 'Tell us what you think about our new product',
      questions: 8,
      responses: 28,
      createdBy: 'John Doe',
      createdAt: '2024-01-10',
    },
    {
      id: 3,
      title: 'Employee Engagement Survey',
      description: 'Annual employee feedback survey',
      questions: 10,
      responses: 156,
      createdBy: 'HR Team',
      createdAt: '2024-01-05',
    },
  ])

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Surveys</h1>
          <p className="text-gray-600 mt-2">Browse and participate in available surveys</p>
        </div>
        <Link
          to="/create"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
        >
          <PlusIcon className="h-5 w-5" />
          Create Survey
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {surveys.map((survey) => (
          <div key={survey.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{survey.title}</h3>
                <p className="text-gray-600 mt-2 text-sm">{survey.description}</p>
              </div>
              <DocumentTextIcon className="h-8 w-8 text-blue-500" />
            </div>
            
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <span className="font-medium">Questions:</span> {survey.questions}
              </div>
              <div>
                <span className="font-medium">Responses:</span> {survey.responses}
              </div>
              <div>
                <span className="font-medium">Created By:</span> {survey.createdBy}
              </div>
              <div>
                <span className="font-medium">Created:</span> {survey.createdAt}
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Link
                to={`/survey/${survey.id}`}
                className="flex-1 text-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
              >
                Take Survey
              </Link>
              <Link
                to={`/analytics/${survey.id}`}
                className="flex items-center justify-center gap-2 bg-white text-gray-700 px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50 transition-colors font-medium"
              >
                <ChartBarIcon className="h-4 w-4" />
                Analytics
              </Link>
            </div>
          </div>
        ))}
      </div>

      {surveys.length === 0 && (
        <div className="text-center py-12">
          <DocumentTextIcon className="h-16 w-16 text-gray-400 mx-auto" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">No surveys available</h3>
          <p className="mt-2 text-gray-600">Be the first to create a survey!</p>
          <div className="mt-6">
            <Link to="/create" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium">
              Create Your First Survey
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default SurveyList