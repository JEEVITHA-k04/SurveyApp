import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Chart as ChartJS, 
  ArcElement, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { 
  UsersIcon, 
  DocumentTextIcon, 
  ChartBarIcon, 
  CheckCircleIcon 
} from '@heroicons/react/24/outline';

// Register ChartJS components
ChartJS.register(
  ArcElement, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend
);

const SurveyAnalytics = () => {
  const { id } = useParams();
  
  const [analytics] = useState({
    survey: {
      id: parseInt(id),
      title: 'Customer Satisfaction Survey',
      description: 'Feedback collected from January 2024',
      totalResponses: 156,
      completionRate: 92,
      averageTime: '4.5 minutes',
      createdAt: '2024-01-05',
    },
    questions: [
      {
        id: 1,
        text: 'How would you rate our service?',
        type: 'single-choice',
        responses: {
          'Excellent': 65,
          'Good': 42,
          'Average': 28,
          'Poor': 15,
          'Very Poor': 6,
        },
      },
      {
        id: 2,
        text: 'Which features do you find most useful?',
        type: 'multiple-choice',
        responses: {
          'User Interface': 89,
          'Performance': 102,
          'Customer Support': 67,
          'Pricing': 45,
          'Features': 78,
        },
      },
      {
        id: 3,
        text: 'Overall satisfaction rating (1-10)',
        type: 'rating',
        responses: {
          '1': 2,
          '2': 4,
          '3': 8,
          '4': 12,
          '5': 18,
          '6': 24,
          '7': 35,
          '8': 29,
          '9': 17,
          '10': 7,
        },
      },
    ],
    demographics: {
      age: {
        '18-24': 23,
        '25-34': 56,
        '35-44': 42,
        '45-54': 25,
        '55+': 10,
      },
      gender: {
        'Male': 82,
        'Female': 71,
        'Other': 3,
      },
    },
  });

  const pieChartData = (question) => ({
    labels: Object.keys(question.responses),
    datasets: [
      {
        data: Object.values(question.responses),
        backgroundColor: [
          '#4F46E5',
          '#7C3AED',
          '#EC4899',
          '#EF4444',
          '#F59E0B',
          '#10B981',
          '#3B82F6',
          '#8B5CF6',
          '#F43F5E',
          '#14B8A6',
        ],
        borderWidth: 1,
      },
    ],
  });

  const barChartData = (data, label) => ({
    labels: Object.keys(data),
    datasets: [
      {
        label: label,
        data: Object.values(data),
        backgroundColor: '#4F46E5',
        borderColor: '#4F46E5',
        borderWidth: 1,
      },
    ],
  });

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
      },
    },
  };

  const barChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Survey Analytics</h1>
        <p className="text-gray-600 mt-2">
          Detailed insights and statistics for "{analytics.survey.title}"
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-primary-50 rounded-lg">
              <UsersIcon className="h-6 w-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Total Responses</p>
              <p className="text-2xl font-bold text-gray-900">
                {analytics.survey.totalResponses}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-50 rounded-lg">
              <CheckCircleIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Completion Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {analytics.survey.completionRate}%
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-50 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Average Time</p>
              <p className="text-2xl font-bold text-gray-900">
                {analytics.survey.averageTime}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-purple-50 rounded-lg">
              <DocumentTextIcon className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Questions</p>
              <p className="text-2xl font-bold text-gray-900">
                {analytics.questions.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Question Analytics */}
      <div className="space-y-8">
        {analytics.questions.map((question, index) => (
          <div key={question.id} className="card">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Q{index + 1}: {question.text}
            </h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Chart */}
              <div className="h-80">
                {question.type === 'rating' ? (
                  <Bar 
                    data={barChartData(question.responses, 'Number of Responses')} 
                    options={barChartOptions} 
                  />
                ) : (
                  <Pie data={pieChartData(question)} options={chartOptions} />
                )}
              </div>

              {/* Response Details */}
              <div className="space-y-4">
                <div className="space-y-3">
                  {Object.entries(question.responses).map(([option, count]) => {
                    const percentage = ((count / analytics.survey.totalResponses) * 100).toFixed(1);
                    return (
                      <div key={option} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-gray-700">{option}</span>
                          <span className="text-gray-600">{count} responses ({percentage}%)</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary-600"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Total Responses:</span>
                    <span>{analytics.survey.totalResponses}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Demographics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Age Distribution</h3>
          <div className="h-64">
            <Bar 
              data={barChartData(analytics.demographics.age, 'Respondents')} 
              options={barChartOptions} 
            />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {Object.entries(analytics.demographics.age).map(([range, count]) => (
              <div key={range} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="font-medium text-gray-700">{range}</span>
                <span className="text-primary-600 font-semibold">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Gender Distribution</h3>
          <div className="h-64">
            <Pie 
              data={pieChartData({ responses: analytics.demographics.gender })} 
              options={chartOptions} 
            />
          </div>
          <div className="mt-6 space-y-3">
            {Object.entries(analytics.demographics.gender).map(([gender, count]) => {
              const percentage = ((count / analytics.survey.totalResponses) * 100).toFixed(1);
              return (
                <div key={gender} className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">{gender}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-primary-600 font-semibold">{count}</span>
                    <span className="text-gray-600 text-sm">({percentage}%)</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Export Options */}
      <div className="card">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Export Data</h3>
            <p className="text-gray-600 mt-1">Download survey data for further analysis</p>
          </div>
          <div className="flex gap-3">
            <button className="btn-secondary">
              Export as CSV
            </button>
            <button className="btn-primary">
              Export as PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurveyAnalytics;