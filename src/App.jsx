import React, { useState, useEffect, useRef } from 'react';
import 'tailwindcss';
// --- NEW: Logo Component ---
const Logo = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="inline-block mr-3"
  >
    <path
      d="M24 4C12.96 4 4 12.96 4 24C4 35.04 12.96 44 24 44C35.04 44 44 35.04 44 24C44 12.96 35.04 4 24 4ZM24 36C17.38 36 12 30.62 12 24C12 17.38 17.38 12 24 12C30.62 12 36 17.38 36 24C36 30.62 30.62 36 24 36Z"
      fill="url(#logo-gradient)"
    />
    <path
      d="M30 20H20V32H30V20Z"
      stroke="url(#logo-gradient-stroke)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24 12V16"
      stroke="url(#logo-gradient-stroke)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M24 32V36"
      stroke="url(#logo-gradient-stroke)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M36 24H32"
      stroke="url(#logo-gradient-stroke)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M16 24H12"
      stroke="url(#logo-gradient-stroke)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <defs>
      <linearGradient
        id="logo-gradient"
        x1="4"
        y1="4"
        x2="44"
        y2="44"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#60A5FA" />
        <stop offset="1" stopColor="#A78BFA" />
      </linearGradient>
      <linearGradient
        id="logo-gradient-stroke"
        x1="12"
        y1="12"
        x2="36"
        y2="36"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#60A5FA" />
        <stop offset="1" stopColor="#A78BFA" />
      </linearGradient>
    </defs>
  </svg>
);

// --- NEW: Score Gauge Component ---
// This is a component to render the animated circular score gauge
const ScoreGauge = ({ score }) => {
  const [displayScore, setDisplayScore] = useState(0);
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  // Animate score to 0 on initial load, then to the target score
  const offset = circumference - (displayScore / 100) * circumference;

  useEffect(() => {
    // Animate from 0 to target score
    let start = 0;
    const end = score;
    if (start === end) return;

    const duration = 1500; // 1.5 seconds
    let startTime = null;

    const animate = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const easedProgress = 0.5 - 0.5 * Math.cos(progress * Math.PI); // Ease-out
      
      const currentScore = Math.round(easedProgress * end);
      setDisplayScore(currentScore);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [score]);

  const getStrokeColor = (s) => {
    if (s < 50) return '#EF4444'; // red-500
    if (s < 75) return '#F59E0B'; // amber-500
    return '#10B981'; // green-500
  };

  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg className="w-full h-full" viewBox="0 0 200 200">
        {/* Background Circle */}
        <circle
          className="text-gray-700"
          strokeWidth="15"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="100"
          cy="100"
        />
        {/* Progress Circle */}
        <circle
          strokeWidth="15"
          stroke={getStrokeColor(displayScore)}
          fill="transparent"
          r={radius}
          cx="100"
          cy="100"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          style={{ transition: 'stroke-dashoffset 0.35s, stroke 0.35s' }}
        />
      </svg>
      {/* Text in the middle */}
      <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
        <span className="text-5xl font-extrabold" style={{ color: getStrokeColor(displayScore) }}>
          {displayScore}
        </span>
        <span className="text-lg text-gray-400">/ 100</span>
      </div>
    </div>
  );
};

// --- Icon Components (Multiple) ---
const SpinnerIcon = () => (
  <svg
    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    ></circle>
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
);

const SummaryIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

// NEW: Positive Feedback Icon
const CheckIcon = () => (
  <svg className="h-5 w-5 text-green-400 mr-3 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

// NEW: Improvement Feedback Icon
const ArrowIcon = () => (
  <svg className="h-5 w-5 text-amber-400 mr-3 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.707-10.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L9.414 11H13a1 1 0 100-2H9.414l1.293-1.293z" clipRule="evenodd" transform="rotate(90 10 10)" />
  </svg>
);

// NEW: Keyword Analysis Icon
const KeywordIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11.257 15l-4.243 4.243a1.5 1.5 0 01-2.122-2.122L9 12.879l-1.743-1.743a6 6 0 015.743-7.743z" />
  </svg>
);

// --- NEW: Example Data and Component ---
// This is the data for the "Load Example" buttons
const exampleData = {
  softwareEngineer: {
    resume: `
Alex Johnson
Software Engineer
alex.johnson@email.com | (555) 123-4567 | linkedin.com/in/alexjohnson

Summary
Dedicated and results-oriented Software Engineer with 5 years of experience in full-stack development. Proven ability to design, develop, and deploy scalable and efficient web applications. Seeking to leverage expertise in React and Node.js to contribute to a challenging and innovative team.

Skills
- Languages: JavaScript (ES6+), Python, HTML5, CSS3
- Frameworks: React, Node.js, Express.js
- Databases: PostgreSQL, MongoDB, Redis
- Tools: Git, Docker, AWS (EC2, S3), CI/CD, Agile Methodologies

Experience
Senior Software Engineer | Tech Solutions Inc. | 2020 – Present
- Led the development of a new microservices-based e-commerce platform, resulting in a 30% increase in performance and a 20% reduction in cart abandonment.
- Designed and implemented RESTful APIs using Node.js and Express, serving over 1 million requests per day.
- Mentored 3 junior developers, conducting code reviews and providing technical guidance.

Software Engineer | Web Innovators | 2018 – 2020
- Developed and maintained responsive user interfaces using React and Redux, improving user engagement metrics by 15%.
- Collaborated with cross-functional teams to define and ship new features.
- Wrote unit and integration tests, achieving 90% code coverage.
    `,
    jobDescription: `
Job Title: Senior React Developer
Location: Remote

We are seeking a highly skilled Senior React Developer to join our dynamic team. The ideal candidate will have a passion for building high-quality, scalable user interfaces. You will be responsible for leading the development of new features, optimizing existing code, and collaborating with our product and design teams.

Responsibilities:
- Develop and maintain web applications using React.js and modern JavaScript.
- Lead front-end architecture and code review sessions.
- Optimize components for maximum performance across a vast array of web-capable devices and browsers.
- Collaborate with backend developers to integrate RESTful APIs.
- Write clean, maintainable, and well-tested code.

Requirements:
- 5+ years of professional experience in software development.
- Expert-level knowledge of React.js and its core principles.
- Strong proficiency in JavaScript, including ES6+ features.
- Experience with popular React.js workflows (such as Redux or Context API).
- Familiarity with Node.js and Express.js is a plus.
- Experience with databases like PostgreSQL or MongoDB.
- Knowledge of modern authorization mechanisms, such as JSON Web Tokens.
- A strong understanding of Agile methodologies.
    `,
  },
  // You could add more examples here (e.g., productManager, dataAnalyst)
};

// This component renders the "Load Example" buttons
const ExampleBank = ({ onExampleSelect }) => (
  <div className="mb-6 bg-gray-800 border border-gray-700 rounded-lg p-4">
    <h3 className="text-sm font-semibold text-gray-400 mb-3 text-center">
      Don't have a resume handy? Try an example:
    </h3>
    <div className="flex justify-center gap-4">
      <button
        onClick={() =>
          onExampleSelect(
            exampleData.softwareEngineer.resume,
            exampleData.softwareEngineer.jobDescription
          )
        }
        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm font-medium rounded-lg transition-all"
      >
        Load Software Engineer Example
      </button>
      {/* Add more buttons here if you add more examples */}
    </div>
  </div>
);

/**
 * Main App Component
 * This single component handles all logic for the AI Resume Analyzer.
 */
export default function App() {
  // --- STATE ---
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  // --- Load external PDF library ---
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.6.347/pdf.min.js';
    script.async = true;

    script.onload = () => {
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.6.347/pdf.worker.min.js';
      }
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // --- FILE HANDLING LOGIC ---
  const processFile = (file) => {
    if (!file) return;

    if (file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        setResumeText(e.target.result);
        setError(null);
      };
      reader.onerror = () => {
        setError('Failed to read the file.');
        setResumeText('');
      };
      reader.readAsText(file);
    } else if (file.type === 'application/pdf') {
      if (typeof window.pdfjsLib === 'undefined') {
        setError('PDF library is still loading. Please try again in a few seconds.');
        return;
      }

      setError(null);
      setIsLoading(true);
      setResumeText('');

      const reader = new FileReader();
      reader.readAsArrayBuffer(file);

      reader.onload = async (e) => {
        try {
          const pdf = await window.pdfjsLib.getDocument(e.target.result).promise;
          const numPages = pdf.numPages;
          let fullText = '';

          for (let i = 1; i <= numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            fullText += textContent.items.map((item) => item.str).join(' ') + '\n';
          }

          setResumeText(fullText);
        } catch (pdfError) {
          console.error('Error parsing PDF:', pdfError);
          setError('Failed to read the PDF. The file might be corrupted or protected.');
          setResumeText('');
        } finally {
          setIsLoading(false);
        }
      };

      reader.onerror = () => {
        setError('Failed to read the file buffer.');
        setIsLoading(false);
      };
    } else {
      setError(
        'This demo only supports .txt and .pdf file uploads. For DOCX files, please copy and paste the text manually.'
      );
      setResumeText('');
    }
  };

  // --- Drag and Drop Handlers ---
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    processFile(file);
  };

  // --- NEW: Example Loader Handler ---
  const handleExampleSelect = (resume, jd) => {
    setResumeText(resume);
    setJobDescription(jd);
    setAnalysisResult(null);
    setError(null);
    // Scroll to the top to see the populated fields
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // --- GEMINI API CALL ---
  const handleAnalyze = async () => {
    if (!resumeText || !jobDescription) {
      setError('Please provide both your resume and the job description.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    // --- NEW: Updated System Prompt ---
    // This prompt asks for much more detail, including keywords.
    const systemPrompt = `You are an expert ATS (Applicant Tracking System) and a professional career coach. Your task is to analyze the provided resume against the provided job description.

You MUST provide a response in a strict JSON format. Do not include any text outside of the JSON structure.

The JSON structure must be:
{
  "score": "A numerical score from 0-100 representing the resume's match for the job.",
  "summary": "A 2-3 sentence summary of the candidate's profile and fit for the role.",
  "jobKeywords": ["An array of the 5-7 most critical keywords/skills from the job description (e.g., 'React.js', 'Node.js', 'Agile Methodologies')."],
  "matchedKeywords": ["An array of keywords from the 'jobKeywords' list that were FOUND in the resume."],
  "missingKeywords": ["An array of keywords from the 'jobKeywords' list that were NOT FOUND in the resume."],
  "positiveFeedback": ["A list of 2-3 specific, positive feedback points about what the resume does well against the job description."],
  "improvementFeedback": ["A list of 2-3 specific, actionable feedback points for improvement."]
}`;

    const userPrompt = `
---RESUME---
${resumeText}
---END RESUME---

---JOB DESCRIPTION---
${jobDescription}
---END JOB DESCRIPTION---
`;

    // --- NEW: Updated JSON Schema ---
    // This schema matches the new, more detailed prompt.
    const schema = {
      type: 'OBJECT',
      properties: {
        score: {
          type: 'NUMBER',
          description:
            'An estimated ATS score from 0 to 100, based on keyword matching, experience relevance, and formatting.',
        },
        summary: {
          type: 'STRING',
          description:
            "A 2-3 sentence summary of the candidate's fit for the role.",
        },
        jobKeywords: {
          type: 'ARRAY',
          items: { type: 'STRING' },
          description: 'A list of 5-7 critical keywords from the job description.',
        },
        matchedKeywords: {
          type: 'ARRAY',
          items: { type: 'STRING' },
          description: 'A list of keywords found in both the job and resume.',
        },
        missingKeywords: {
          type: 'ARRAY',
          items: { type: 'STRING' },
          description: 'A list of keywords from the job that are missing from the resume.',
        },
        positiveFeedback: {
          type: 'ARRAY',
          items: { type: 'STRING' },
          description: 'A list of 2-3 positive feedback points.',
        },
        improvementFeedback: {
          type: 'ARRAY',
          items: { type: 'STRING' },
          description: 'A list of 2-3 actionable improvement suggestions.',
        },
      },
      required: [
        'score',
        'summary',
        'jobKeywords',
        'matchedKeywords',
        'missingKeywords',
        'positiveFeedback',
        'improvementFeedback'
      ],
    };

    // --- API Configuration ---
    // WARNING: You have hardcoded your API key here at your request.
    // This is NOT secure. Do not share this file or upload it to GitHub.
    const apiKey = "AIzaSyCZx1fCctEYBsEp8f_WOCeR8d2QtaMBz3I"; 
    
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{ parts: [{ text: userPrompt }] }],
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: schema,
      },
    };

    // --- Fetch Request with Exponential Backoff ---
    let response;
    let delay = 1000;
    for (let i = 0; i < 5; i++) {
      try {
        response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          break;
        } else if (response.status === 429) {
          await new Promise((resolve) => setTimeout(resolve, delay));
          delay *= 2;
        } else {
          // NEW: Handle 403 Forbidden (API Key Error)
          if (response.status === 403) {
             throw new Error("API Error: 403 Forbidden. Check if your API key is correct and has permissions.");
          }
          throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
      } catch (e) {
        if (i === 4) {
          console.error(e);
          setError(`An error occurred: ${e.message}. Please try again later.`);
          setIsLoading(false);
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 2;
      }
    }

    try {
      const result = await response.json();

      if (
        result.candidates &&
        result.candidates[0].content &&
        result.candidates[0].content.parts &&
        result.candidates[0].content.parts[0].text
      ) {
        const jsonResponse = result.candidates[0].content.parts[0].text;
        const parsedJson = JSON.parse(jsonResponse);
        setAnalysisResult(parsedJson);
      } else {
        console.error('Unexpected API response structure:', result);
        if(result.promptFeedback) {
          console.error('Prompt Feedback:', result.promptFeedback);
           setError(`The request was blocked. Reason: ${result.promptFeedback.blockReason}.`);
        } else {
          setError('Could not parse the analysis. The API returned an unexpected format.');
        }
      }
    } catch (e) {
      console.error(e);
      setError('An error occurred while parsing the response. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // --- RENDER ---
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white font-sans p-4 sm:p-8">
      <div className="w-full max-w-7xl">
        {/* --- Header --- */}
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 flex items-center justify-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            <Logo />
            AI Resume Analyzer
          </h1>
          <p className="text-lg sm:text-xl text-gray-400">
            Get an instant ATS score, keyword analysis, and expert feedback.
          </p>
        </header>

        {/* --- NEW: Example Bank --- */}
        <ExampleBank onExampleSelect={handleExampleSelect} />

        {/* --- Input Section --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Resume Input */}
          <div>
            <label
              htmlFor="resume"
              className="block text-lg font-semibold mb-2 text-gray-300"
            >
              Paste or Upload Resume (.txt, .pdf)
            </label>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              accept=".txt,.pdf"
              className="hidden"
            />

            <div
              className={`w-full bg-gray-800 border-2 border-dashed border-gray-700 rounded-lg shadow-inner focus:outline-none transition-all ${
                isDragging
                  ? 'border-blue-500 bg-gray-700'
                  : 'border-gray-700'
              } flex flex-col`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <textarea
                id="resume"
                rows="12"
                className="w-full p-4 bg-gray-800 border-0 rounded-t-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                placeholder="Paste your full resume text here..."
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                onDragOver={(e) => e.stopPropagation()}
                onDragLeave={(e) => e.stopPropagation()}
                onDrop={(e) => e.stopPropagation()}
              />
              <div className="flex items-center w-full px-4 my-2">
                <div className="flex-grow border-t border-gray-600"></div>
                <span className="flex-shrink mx-4 text-gray-400 text-sm">OR</span>
                <div className="flex-grow border-t border-gray-600"></div>
              </div>
              <div className="flex flex-col items-center justify-center p-4">
                <button
                  type="button"
                  onClick={() => fileInputRef.current.click()}
                  className="text-blue-400 hover:text-blue-300 font-medium"
                >
                  Click to upload a file
                </button>
                <p className="text-sm text-gray-500 mt-1">
                  Or drag and drop a .txt or .pdf file
                </p>
                <p className="text-xs text-yellow-500 mt-2 text-center">
                  (Note: This demo only supports .txt & .pdf upload.
                  <br />
                  For DOCX, please paste the text above.)
                </p>
              </div>
            </div>
          </div>

          {/* Job Description Input */}
          <div>
            <label
              htmlFor="job"
              className="block text-lg font-semibold mb-2 text-gray-300"
            >
              Paste the Job Description
            </label>
            <textarea
              id="job"
              rows="20"
              className="w-full p-4 bg-gray-800 border border-gray-700 rounded-lg shadow-inner focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition-all"
              placeholder="Paste the target job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>
        </div>

        {/* --- Action Button --- */}
        <div className="text-center mb-8">
          <button
            onClick={handleAnalyze}
            disabled={isLoading}
            className="px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold text-lg rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center mx-auto"
          >
            {isLoading ? (
              <>
                <SpinnerIcon />
                Analyzing...
              </>
            ) : (
              'Analyze Resume'
            )}
          </button>
        </div>

        {/* --- Results Section --- */}
        <div className="w-full">
          {/* Error Message */}
          {error && (
            <div className="bg-red-800 border border-red-600 text-red-200 p-4 rounded-lg text-center shadow-lg">
              <strong>Error:</strong> {error}
            </div>
          )}

          {/* Loading State for Results */}
          {isLoading && !error && (
            <div className="text-center text-gray-400 flex flex-col items-center">
              <SpinnerIcon />
              <p className="text-lg mt-2">Generating analysis... this may take a moment.</p>
            </div>
          )}

          {/* --- NEW: Analysis Results Grid --- */}
          {analysisResult && !isLoading && !error && (
            <div
              className="animate-fade-in"
              style={{ animation: 'fadeIn 0.5s ease-out' }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Card 1: ATS Score */}
                <div className="bg-gray-800 p-6 rounded-2xl shadow-2xl border border-gray-700 flex flex-col items-center justify-center">
                  <h2 className="text-2xl font-semibold text-gray-300 mb-4">
                    Estimated ATS Score
                  </h2>
                  <ScoreGauge score={analysisResult.score} />
                  <p className="text-gray-400 mt-4 text-center">
                    Based on relevance to the job description.
                  </p>
                </div>

                {/* Card 2: NEW: Keyword Analysis */}
                <div className="bg-gray-800 p-6 rounded-2xl shadow-2xl border border-gray-700">
                  <h2 className="flex items-center text-2xl font-semibold text-gray-300 mb-4">
                    <KeywordIcon />
                    Keyword Analysis
                  </h2>
                  <p className="text-gray-400 mb-4">
                    Critical keywords found in the job description.
                  </p>
                  <div className="mb-4">
                    <h3 className="font-semibold text-green-400 mb-2">Matched Keywords</h3>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.matchedKeywords.length > 0 ? (
                        analysisResult.matchedKeywords.map((item, index) => (
                          <span key={index} className="px-3 py-1 bg-green-800 text-green-200 rounded-full text-sm font-medium">
                            {item}
                          </span>
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm">No keywords matched.</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-amber-400 mb-2">Missing Keywords</h3>
                    <div className="flex flex-wrap gap-2">
                       {analysisResult.missingKeywords.length > 0 ? (
                        analysisResult.missingKeywords.map((item, index) => (
                          <span key={index} className="px-3 py-1 bg-amber-800 text-amber-200 rounded-full text-sm font-medium">
                            {item}
                          </span>
                        ))
                       ) : (
                        <p className="text-gray-500 text-sm">No keywords missing. Great job!</p>
                       )}
                    </div>
                  </div>
                </div>

                {/* Card 3: Summary */}
                <div className="bg-gray-800 p-6 rounded-2xl shadow-2xl border border-gray-700">
                  <h2 className="flex items-center text-2xl font-semibold text-gray-300 mb-4">
                    <SummaryIcon />
                    Profile Summary
                  </h2>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {analysisResult.summary}
                  </p>
                </div>

                {/* Card 4: NEW: Split Feedback */}
                <div className="bg-gray-800 p-6 rounded-2xl shadow-2xl border border-gray-700">
                  <h2 className="flex items-center text-2xl font-semibold text-gray-300 mb-4">
                    Actionable Feedback
                  </h2>
                  <div className="mb-4">
                    <h3 className="font-semibold text-green-400 mb-3">What You're Doing Well</h3>
                    <ul className="space-y-3">
                      {analysisResult.positiveFeedback.map((item, index) => (
                        <li key={index} className="flex items-start text-gray-300 text-lg">
                          <CheckIcon />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-amber-400 mb-3">Areas for Improvement</h3>
                    <ul className="space-y-3">
                      {analysisResult.improvementFeedback.map((item, index) => (
                        <li key={index} className="flex items-start text-gray-300 text-lg">
                          <ArrowIcon />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Simple CSS for fade-in animation */}
        <style>
          {`
            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
            .animate-fade-in {
              animation: fadeIn 0.5s ease-out;
            }
          `}
        </style>
      </div>
    </div>
  );
}