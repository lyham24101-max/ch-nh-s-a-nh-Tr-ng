
import React from 'react';

interface ResultDisplayProps {
  resultUrl: string;
  prompt: string;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ resultUrl, prompt }) => {
  const downloadName = prompt.substring(0, 30).replace(/\s/g, '_') || 'generated_result';
  return (
    <div className="w-full h-full flex items-center justify-center relative group animate-fade-in">
      <img src={resultUrl} alt="Kết quả đã tạo" className="max-w-full max-h-full object-contain rounded-lg" />
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <a
          href={resultUrl}
          download={`${downloadName}.png`}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Tải xuống
        </a>
      </div>
    </div>
  );
};

export default ResultDisplay;
