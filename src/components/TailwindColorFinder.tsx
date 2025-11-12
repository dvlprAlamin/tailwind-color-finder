import React, { useState, useMemo } from 'react';
import { Search, Copy, Check } from 'lucide-react';
import { findClosestColors } from '../utils/utils';

const TailwindColorFinder: React.FC = () => {
  const [inputColor, setInputColor] = useState<string>('');
  const [copied, setCopied] = useState<string>('');

  const matches = useMemo(() => findClosestColors(inputColor), [inputColor]);

  const copyToClipboard = (text: string): void => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Tailwind Color Finder
          </h1>
          <p className="text-slate-600">
            Find the closest Tailwind CSS color class for any hex color
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={inputColor}
              onChange={(e) => setInputColor(e.target.value)}
              placeholder="Enter hex color (e.g., #3B82F6 or 3B82F6)"
              className="w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
            />
          </div>

          {inputColor && matches.length === 0 && (
            <p className="text-red-500 mt-4 text-center">
              Please enter a valid hex color code
            </p>
          )}
        </div>

        {matches.length > 0 && (
          <div className="space-y-3">
            {matches[0].isExact && (
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 mb-4">
                <p className="text-green-800 font-semibold text-center">
                  🎉 Exact match found!
                </p>
              </div>
            )}

            {matches.map((match, index) => (
              <div
                key={`${match.className}-${index}`}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-4 flex items-center gap-4"
              >
                <div
                  className="w-20 h-20 rounded-lg shadow-inner flex-shrink-0"
                  style={{ backgroundColor: match.hex }}
                />

                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-slate-900">
                      {match.name}-{match.shade}
                    </h3>
                    {match.isExact && (
                      <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">
                        EXACT
                      </span>
                    )}
                    {index === 0 && !match.isExact && (
                      <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-1 rounded">
                        CLOSEST
                      </span>
                    )}
                  </div>
                  <p className="text-slate-500 font-mono text-sm">
                    {match.hex}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => copyToClipboard(`bg-${match.className}`)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg font-mono text-sm transition-colors flex items-center gap-2"
                  >
                    {copied === `bg-${match.className}` ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    bg-{match.className}
                  </button>
                  <button
                    onClick={() => copyToClipboard(`text-${match.className}`)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg font-mono text-sm transition-colors flex items-center gap-2"
                  >
                    {copied === `text-${match.className}` ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    text-{match.className}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TailwindColorFinder;
