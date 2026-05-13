// src/components/PPT/PPTModal.jsx
import React from 'react';
import { X, Eye, Download, Calendar, User, Clock, Share2, Copy, Check } from 'lucide-react';

const PPTModal = ({ ppt, onClose, onDownload, formatDate }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">{ppt.title}</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Thumbnail */}
            <div className="relative h-64 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-700 mb-6">
              <img src={ppt.thumbnail} alt={ppt.title} className="w-full h-full object-cover" />
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3 text-center">
                <Calendar size={18} className="text-[#4CAF50] mx-auto mb-1" />
                <p className="text-xs text-gray-500">Published</p>
                <p className="text-sm font-medium">{formatDate(ppt.date)}</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3 text-center">
                <Eye size={18} className="text-[#4CAF50] mx-auto mb-1" />
                <p className="text-xs text-gray-500">Views</p>
                <p className="text-sm font-medium">{ppt.views}</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3 text-center">
                <Download size={18} className="text-[#4CAF50] mx-auto mb-1" />
                <p className="text-xs text-gray-500">Downloads</p>
                <p className="text-sm font-medium">{ppt.downloads}</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3 text-center">
                <User size={18} className="text-[#4CAF50] mx-auto mb-1" />
                <p className="text-xs text-gray-500">Author</p>
                <p className="text-sm font-medium">{ppt.author}</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Description</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{ppt.description}</p>
            </div>

            {/* Tags */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {ppt.tags.map((tag, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-lg text-xs text-gray-600 dark:text-gray-400">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={() => onDownload(ppt)}
                className="flex-1 px-4 py-2.5 bg-[#4CAF50] text-white rounded-lg hover:bg-[#2E7D32] transition-colors flex items-center justify-center gap-2"
              >
                <Download size={18} />
                Download Presentation ({ppt.size})
              </button>
              <button
                onClick={handleCopyLink}
                className="px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
              >
                {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PPTModal;