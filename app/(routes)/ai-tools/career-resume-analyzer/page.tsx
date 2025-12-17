'use client'
import axios from 'axios';
import { useState } from 'react';

function CareerResumeAnalyzer() {
  const [loading, setLoading] = useState(false);
  const [resume, setResume] = useState('');
  const [analysis, setAnalysis] = useState('');

  const analyzeResume = async () => {
    if (!resume.trim()) return;
    setLoading(true);

    try {
      const result = await axios.post('/api/ai-career-chat-agent', {
        userInput: `Please analyze this resume and provide detailed feedback on improvements, strengths, and weaknesses:\n\n${resume}`,
      });

      setAnalysis(result.data.response || 'No analysis available');
    } catch (error) {
      console.error('Error analyzing resume:', error);
      setAnalysis('Error analyzing resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="w-full p-8 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Prague, serif' }}>
          Career Resume Analyzer
        </h1>
        <p className="text-gray-300 mb-8">Check the Score of your Resume</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="bg-gray-800 rounded-lg p-6">
            <label className="block text-lg font-semibold mb-4">Paste Your Resume</label>
            <textarea
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              placeholder="Paste your resume content here..."
              className="w-full h-80 bg-gray-700 text-white p-4 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={analyzeResume}
              disabled={loading}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-bold py-3 rounded transition"
            >
              {loading ? 'Analyzing...' : 'Analyze Resume'}
            </button>
          </div>

          {/* Analysis Section */}
          <div className="bg-gray-800 rounded-lg p-6">
            <label className="block text-lg font-semibold mb-4">Analysis Results</label>
            <div className="w-full h-80 bg-gray-700 text-gray-100 p-4 rounded overflow-y-auto whitespace-pre-wrap">
              {analysis || 'Analysis results will appear here...'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CareerResumeAnalyzer;
