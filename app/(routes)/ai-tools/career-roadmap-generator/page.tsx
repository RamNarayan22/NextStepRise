'use client'
import axios from 'axios';
import { useState } from 'react';

function CareerRoadmapGenerator() {
  const [loading, setLoading] = useState(false);
  const [careerGoal, setCareerGoal] = useState('');
  const [currentRole, setCurrentRole] = useState('');
  const [experience, setExperience] = useState('');
  const [roadmap, setRoadmap] = useState('');

  const generateRoadmap = async () => {
    if (!careerGoal.trim() || !currentRole.trim()) return;
    setLoading(true);

    try {
      const result = await axios.post('/api/ai-career-chat-agent', {
        userInput: `Create a detailed career roadmap with the following information:\n\nCurrent Role: ${currentRole}\nYears of Experience: ${experience}\nCareer Goal: ${careerGoal}\n\nProvide a step-by-step roadmap with skills to acquire, certifications, timeline, and milestones.`,
      });

      setRoadmap(result.data.response || 'No roadmap generated');
    } catch (error) {
      console.error('Error generating roadmap:', error);
      setRoadmap('Error generating roadmap. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const downloadRoadmap = () => {
    const element = document.createElement('a');
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(roadmap)
    );
    element.setAttribute('download', 'career_roadmap.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="w-full p-8 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Prague, serif' }}>
          Career Roadmap Generator
        </h1>
        <p className="text-gray-300 mb-8">Get the Perfect Career Roadmap</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-lg p-6">
              <label className="block text-lg font-semibold mb-4">Current Role/Position</label>
              <input
                type="text"
                value={currentRole}
                onChange={(e) => setCurrentRole(e.target.value)}
                placeholder="e.g., Junior Frontend Developer"
                className="w-full bg-gray-700 text-white p-4 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <label className="block text-lg font-semibold mb-4">Years of Experience</label>
              <input
                type="text"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="e.g., 2 years"
                className="w-full bg-gray-700 text-white p-4 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <label className="block text-lg font-semibold mb-4">Career Goal</label>
              <textarea
                value={careerGoal}
                onChange={(e) => setCareerGoal(e.target.value)}
                placeholder="Where do you want to be in 5-10 years?"
                className="w-full h-24 bg-gray-700 text-white p-4 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <button
              onClick={generateRoadmap}
              disabled={loading}
              className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-600 text-white font-bold py-3 rounded transition"
            >
              {loading ? 'Generating...' : 'Generate Roadmap'}
            </button>
          </div>

          {/* Output Section */}
          <div className="bg-gray-800 rounded-lg p-6">
            <label className="block text-lg font-semibold mb-4">Your Career Roadmap</label>
            <div className="w-full h-96 bg-gray-700 text-gray-100 p-4 rounded overflow-y-auto whitespace-pre-wrap">
              {roadmap || 'Roadmap will appear here...'}
            </div>
            {roadmap && (
              <button
                onClick={downloadRoadmap}
                className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded transition"
              >
                Download
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CareerRoadmapGenerator;
