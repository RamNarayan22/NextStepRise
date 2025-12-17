'use client'
import axios from 'axios';
import { useState } from 'react';

function CoverLetterGenerator() {
  const [loading, setLoading] = useState(false);
  const [jobDescription, setJobDescription] = useState('');
  const [yourInfo, setYourInfo] = useState('');
  const [coverLetter, setCoverLetter] = useState('');

  const generateCoverLetter = async () => {
    if (!jobDescription.trim() || !yourInfo.trim()) return;
    setLoading(true);

    try {
      const result = await axios.post('/api/ai-career-chat-agent', {
        userInput: `Generate a professional cover letter for this job and applicant info:\n\nJob Description:\n${jobDescription}\n\nApplicant Info:\n${yourInfo}`,
      });

      setCoverLetter(result.data.response || 'No cover letter generated');
    } catch (error) {
      console.error('Error generating cover letter:', error);
      setCoverLetter('Error generating cover letter. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const downloadCoverLetter = () => {
    const element = document.createElement('a');
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(coverLetter)
    );
    element.setAttribute('download', 'cover_letter.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="w-full p-8 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Prague, serif' }}>
          Cover Letter Generator
        </h1>
        <p className="text-gray-300 mb-8">Get your CoverLetter Ready</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-lg p-6">
              <label className="block text-lg font-semibold mb-4">Job Description</label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description..."
                className="w-full h-40 bg-gray-700 text-white p-4 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <label className="block text-lg font-semibold mb-4">Your Info</label>
              <textarea
                value={yourInfo}
                onChange={(e) => setYourInfo(e.target.value)}
                placeholder="Your name, skills, experience, achievements..."
                className="w-full h-40 bg-gray-700 text-white p-4 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <button
              onClick={generateCoverLetter}
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white font-bold py-3 rounded transition"
            >
              {loading ? 'Generating...' : 'Generate Cover Letter'}
            </button>
          </div>

          {/* Output Section */}
          <div className="bg-gray-800 rounded-lg p-6">
            <label className="block text-lg font-semibold mb-4">Your Cover Letter</label>
            <div className="w-full h-96 bg-gray-700 text-gray-100 p-4 rounded overflow-y-auto whitespace-pre-wrap">
              {coverLetter || 'Cover letter will appear here...'}
            </div>
            {coverLetter && (
              <button
                onClick={downloadCoverLetter}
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

export default CoverLetterGenerator;
