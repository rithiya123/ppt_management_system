// src/components/PPT/PPTList.jsx
import React from 'react';
import { Eye, Download, Trash2, Share2, Star, StarOff, Calendar, User } from 'lucide-react';

const PPTList = ({ presentations, favorites, onToggleFavorite, onView, onDownload, onDelete, formatDate }) => {
  return (
    <div className="space-y-3">
      {presentations.map((ppt) => (
        <div key={ppt.id} className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-all duration-300">
          <div className="flex flex-col sm:flex-row">
            {/* Thumbnail */}
            <div 
              className="relative sm:w-48 h-32 bg-gray-100 dark:bg-gray-700 overflow-hidden cursor-pointer"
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
                  className="p-1 bg-black/50 backdrop-blur-sm rounded-full text-white hover:scale-110 transition-transform"
                >
                  {favorites.includes(ppt.id) ? <Star size={12} fill="gold" stroke="gold" /> : <StarOff size={12} />}
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-4">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div className="flex-1">
                  <h3 
                    className="font-semibold text-gray-800 dark:text-white mb-1 cursor-pointer hover:text-[#4CAF50] transition-colors"
                    onClick={() => onView(ppt)}
                  >
                    {ppt.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 line-clamp-2">{ppt.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {formatDate(ppt.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={12} /> {ppt.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye size={12} /> {ppt.views} views
                    </span>
                    <span className="flex items-center gap-1">
                      <Download size={12} /> {ppt.downloads} downloads
                    </span>
                    <span className="text-gray-400">{ppt.slides} slides • {ppt.size}</span>
                  </div>
                </div>

                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => onView(ppt)}
                    className="px-3 py-1.5 text-xs text-[#4CAF50] border border-[#4CAF50] rounded-lg hover:bg-[#4CAF50] hover:text-white transition-colors flex items-center gap-1"
                  >
                    <Eye size={12} /> View
                  </button>
                  <button
                    onClick={() => onDownload(ppt)}
                    className="px-3 py-1.5 text-xs bg-[#4CAF50] text-white rounded-lg hover:bg-[#2E7D32] transition-colors flex items-center gap-1"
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
          </div>
        </div>
      ))}
    </div>
  );
};

export default PPTList;