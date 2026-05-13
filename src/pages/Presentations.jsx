// src/pages/Presentations.jsx
import React, { useState, useEffect } from 'react';
import {
  FileText, Search, Upload, Plus, Grid, List, Eye, Download,
  Trash2, Edit, Share2, Star, StarOff, X, ChevronDown,
  ChevronLeft, ChevronRight, SlidersHorizontal, Calendar,
  User, Clock, Filter, MoreVertical, Copy, Check
} from 'lucide-react';
import PPTGrid from '../components/PPT/PPTGrid';
import PPTList from '../components/PPT/PPTList';
import UploadModal from '../components/PPT/UploadModal';
import PPTModal from '../components/PPT/PPTModal';

const Presentations = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('latest');
  const [sortOpen, setSortOpen] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedPPT, setSelectedPPT] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('ppt_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [presentations, setPresentations] = useState([
    {
      id: 1,
      title: 'Annual Report 2024',
      description: 'Comprehensive annual report showcasing company performance and achievements throughout the fiscal year.',
      thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      category: 'Reports',
      author: 'Boroth',
      date: '2024-12-20',
      views: 1245,
      downloads: 342,
      slides: 45,
      size: '5.2 MB',
      tags: ['annual', 'report', 'financial']
    },
    {
      id: 2,
      title: 'Marketing Strategy Q4 2024',
      description: 'Strategic marketing plan for the fourth quarter including campaign timelines and budget allocation.',
      thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      category: 'Marketing',
      author: 'Sokha',
      date: '2024-11-15',
      views: 987,
      downloads: 256,
      slides: 32,
      size: '3.8 MB',
      tags: ['marketing', 'strategy', 'q4']
    },
    {
      id: 3,
      title: 'Product Launch Plan',
      description: 'Detailed product launch strategy including market analysis, timeline, and KPIs.',
      thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      category: 'Product',
      author: 'Dara',
      date: '2024-10-10',
      views: 876,
      downloads: 198,
      slides: 28,
      size: '4.1 MB',
      tags: ['product', 'launch', 'strategy']
    },
    {
      id: 4,
      title: 'Financial Summary 2024',
      description: 'Quarterly financial performance analysis with revenue breakdown and projections.',
      thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      category: 'Finance',
      author: 'Rithy',
      date: '2024-09-05',
      views: 654,
      downloads: 145,
      slides: 38,
      size: '4.5 MB',
      tags: ['finance', 'summary', 'revenue']
    },
    {
      id: 5,
      title: 'HR Annual Review',
      description: 'Human resources performance review including recruitment, retention, and training metrics.',
      thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      category: 'HR',
      author: 'Srey Mom',
      date: '2024-08-20',
      views: 543,
      downloads: 98,
      slides: 25,
      size: '3.2 MB',
      tags: ['hr', 'review', 'annual']
    },
    {
      id: 6,
      title: 'IT Infrastructure Plan',
      description: 'Comprehensive IT infrastructure upgrade plan including cloud migration strategy.',
      thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      category: 'IT',
      author: 'Vichea',
      date: '2024-07-15',
      views: 432,
      downloads: 87,
      slides: 35,
      size: '4.8 MB',
      tags: ['it', 'infrastructure', 'cloud']
    }
  ]);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('ppt_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const filteredPresentations = presentations
    .filter(ppt => {
      if (!searchQuery) return true;
      return ppt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
             ppt.description.toLowerCase().includes(searchQuery.toLowerCase());
    })
    .sort((a, b) => {
      switch(sortBy) {
        case 'oldest':
          return new Date(a.date) - new Date(b.date);
        case 'popular':
          return b.views - a.views;
        case 'downloads':
          return b.downloads - a.downloads;
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });

  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredPresentations.length / itemsPerPage);
  const paginatedPresentations = filteredPresentations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const startItem = filteredPresentations.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0;
  const endItem = Math.min(currentPage * itemsPerPage, filteredPresentations.length);

  const handleViewPPT = (ppt) => {
    // Increment view count
    setPresentations(prev => prev.map(p => 
      p.id === ppt.id ? { ...p, views: p.views + 1 } : p
    ));
    setSelectedPPT(ppt);
    setShowModal(true);
  };

  const handleDownload = (ppt) => {
    setPresentations(prev => prev.map(p => 
      p.id === ppt.id ? { ...p, downloads: p.downloads + 1 } : p
    ));
    alert(`Downloading: ${ppt.title}`);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this presentation?')) {
      setPresentations(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleDropdownToggle = (dropdownName, e) => {
    e.stopPropagation();
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
    if (dropdownName === 'sort') setSortOpen(!sortOpen);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Presentations</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage and organize your PPT files</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#4CAF50] text-white rounded-lg hover:bg-[#2E7D32] transition-colors shadow-sm"
        >
          <Upload size={18} />
          <span>Upload PPT</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 mb-6">
        <div className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search presentations..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] bg-white dark:bg-gray-900 text-sm"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <button
                onClick={(e) => handleDropdownToggle('sort', e)}
                className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <SlidersHorizontal size={16} />
                <span>Sort: {sortBy === 'latest' ? 'Latest' : sortBy === 'oldest' ? 'Oldest' : sortBy === 'popular' ? 'Most Viewed' : 'Most Downloaded'}</span>
                <ChevronDown size={14} className={`transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
              </button>

              {sortOpen && (
                <div className="absolute top-full right-0 mt-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50 min-w-[160px]">
                  {[
                    { value: 'latest', label: 'Latest' },
                    { value: 'oldest', label: 'Oldest' },
                    { value: 'popular', label: 'Most Viewed' },
                    { value: 'downloads', label: 'Most Downloaded' }
                  ].map(option => (
                    <button
                      key={option.value}
                      onClick={() => { setSortBy(option.value); setSortOpen(false); setActiveDropdown(null); }}
                      className={`w-full px-4 py-2 text-left text-sm ${sortBy === option.value ? 'text-[#4CAF50] bg-green-50 dark:bg-green-900/20' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-gray-600 text-[#4CAF50] shadow-sm' : 'text-gray-500'}`}
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white dark:bg-gray-600 text-[#4CAF50] shadow-sm' : 'text-gray-500'}`}
              >
                <List size={18} />
              </button>
            </div>
          </div>

          {/* Active Filters */}
          {(searchQuery || sortBy !== 'latest') && (
            <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
              <span className="text-xs text-gray-500">Active filters:</span>
              {sortBy !== 'latest' && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                  Sort: {sortBy === 'oldest' ? 'Oldest' : sortBy === 'popular' ? 'Most Viewed' : 'Most Downloaded'}
                  <button onClick={() => setSortBy('latest')} className="hover:bg-gray-200 rounded-full p-0.5">
                    <X size={10} />
                  </button>
                </span>
              )}
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                  "{searchQuery}"
                  <button onClick={() => setSearchQuery('')} className="hover:bg-gray-200 rounded-full p-0.5">
                    <X size={10} />
                  </button>
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        {filteredPresentations.length > 0
          ? `Showing ${startItem}-${endItem} of ${filteredPresentations.length} presentations`
          : 'No presentations found'}
      </div>

      {/* Presentations Grid/List */}
      {viewMode === 'grid' ? (
        <PPTGrid 
          presentations={paginatedPresentations}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onView={handleViewPPT}
          onDownload={handleDownload}
          onDelete={handleDelete}
          formatDate={formatDate}
        />
      ) : (
        <PPTList 
          presentations={paginatedPresentations}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onView={handleViewPPT}
          onDownload={handleDownload}
          onDelete={handleDelete}
          formatDate={formatDate}
        />
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-1">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} />
          </button>
          {[...Array(Math.min(5, totalPages))].map((_, i) => {
            let pageNum;
            if (totalPages <= 5) pageNum = i + 1;
            else if (currentPage <= 3) pageNum = i + 1;
            else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
            else pageNum = currentPage - 2 + i;
            return (
              <button
                key={i}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                  currentPage === pageNum
                    ? 'bg-[#4CAF50] text-white'
                    : 'border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <UploadModal onClose={() => setShowUploadModal(false)} />
      )}

      {/* PPT View Modal */}
      {showModal && selectedPPT && (
        <PPTModal 
          ppt={selectedPPT} 
          onClose={() => setShowModal(false)}
          onDownload={handleDownload}
          formatDate={formatDate}
        />
      )}
    </div>
  );
};

export default Presentations;