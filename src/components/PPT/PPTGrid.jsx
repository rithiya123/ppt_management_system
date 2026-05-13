// src/components/PPT/PPTGrid.jsx
import React from 'react';
import { Eye, Download, Trash2, Share2, Star, StarOff } from 'lucide-react';

const PPTGrid = ({ presentations, favorites, onToggleFavorite, onView, onDownload, onDelete, formatDate }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {presentations.map((ppt) => (
        <div key={ppt.id} className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-all duration-300">
          {/* Thumbnail */}
          <div 
            className="relative h-40 bg-gray-100 dark:bg-gray-700 overflow-hidden cursor-pointer"
            onClick={() => onView(ppt)}
          >
            <img 
              src={ppt.thumbnail} 
              alt={ppt.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-2 right-2">
              <button
                onClick={(e) => { e.stopPropagation(); onToggleFavorite(ppt.id); }}
                className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full text-white hover:scale-110 transition-transform"
              >
                {favorites.includes(ppt.id) ? <Star size={14} fill="gold" stroke="gold" /> : <StarOff size={14} />}
              </button>
            </div>
            <div className="absolute bottom-2 left-2">
              <span className="px-2 py-0.5 bg-black/60 backdrop-blur-sm text-white text-xs rounded-full">
                {ppt.slides} slides
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 
              className="font-semibold text-gray-800 dark:text-white mb-1 line-clamp-1 cursor-pointer hover:text-[#4CAF50] transition-colors"
              onClick={() => onView(ppt)}
            >
              {ppt.title}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 line-clamp-2">{ppt.description}</p>
            
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
              <span>{formatDate(ppt.date)}</span>
              <span>•</span>
              <span>{ppt.author}</span>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
              <span className="flex items-center gap-0.5">
                <Eye size={12} /> {ppt.views}
              </span>
              <span className="flex items-center gap-0.5">
                <Download size={12} /> {ppt.downloads}
              </span>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-gray-100 dark:border-gray-700">
              <button
                onClick={() => onView(ppt)}
                className="flex-1 px-2 py-1.5 text-xs text-[#4CAF50] border border-[#4CAF50] rounded-lg hover:bg-[#4CAF50] hover:text-white transition-colors flex items-center justify-center gap-1"
              >
                <Eye size={12} /> View
              </button>
              <button
                onClick={() => onDownload(ppt)}
                className="flex-1 px-2 py-1.5 text-xs bg-[#4CAF50] text-white rounded-lg hover:bg-[#2E7D32] transition-colors flex items-center justify-center gap-1"
              >
                <Download size={12} /> Download
              </button>
              <button
                onClick={() => onDelete(ppt.id)}
                className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PPTGrid;