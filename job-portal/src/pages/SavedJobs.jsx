import { useState } from 'react';
import JobCard from '../components/JobCard';
import { Link } from 'react-router-dom';
import { ArrowLeft, HeartOff, Search, BookmarkCheck } from 'lucide-react';

const SavedJobs = ({ jobs, favorites, onToggleFavorite, onDeleteJob }) => {
  const [searchTerm, setSearchTerm] = useState("");

  // 1. Get the list of jobs that are currently bookmarked
  const allSavedJobs = jobs.filter(job => favorites.includes(job.id));

  // 2. Filter that bookmarked list based on the search input
  const filteredSavedJobs = allSavedJobs.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-3 transition-colors font-medium group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
            Back to Browse
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Saved Jobs</h1>
            <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-black flex items-center gap-1">
              <BookmarkCheck size={14} />
              {allSavedJobs.length}
            </div>
          </div>
        </div>

        {/* Conditional Search Input: Only show if there are saved jobs to search through */}
        {allSavedJobs.length > 0 && (
          <div className="relative w-full md:w-96 group">
            <Search 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" 
              size={20} 
            />
            <input 
              type="text"
              placeholder="Search your saved listings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all shadow-sm bg-white"
            />
          </div>
        )}
      </div>

      {/* Logic for Rendering Content */}
      {allSavedJobs.length === 0 ? (
        /* Case 1: No jobs have been saved at all */
        <div className="text-center py-24 bg-white rounded-[2rem] border-2 border-dashed border-gray-100 shadow-inner">
          <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <HeartOff size={32} className="text-red-300" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Your collection is empty</h2>
          <p className="text-gray-500 mt-2 mb-8 max-w-xs mx-auto">
            Find opportunities you like and click the heart icon to save them for later.
          </p>
          <Link 
            to="/" 
            className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100"
          >
            Explore Jobs
          </Link>
        </div>
      ) : filteredSavedJobs.length > 0 ? (
        /* Case 2: Saved jobs exist and match the search criteria */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSavedJobs.map(job => (
            <JobCard 
              key={job.id} 
              job={job} 
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onDelete={() => onDeleteJob(job.id)} 
            />
          ))}
        </div>
      ) : (
        /* Case 3: Saved jobs exist but none match the search text */
        <div className="text-center py-20 bg-gray-50 rounded-[2rem] border border-gray-100">
          <div className="text-5xl mb-4">🕵️‍♂️</div>
          <p className="text-gray-500 text-xl font-medium">
            No saved jobs match "<span className="text-gray-900 font-bold">{searchTerm}</span>"
          </p>
          <button 
            onClick={() => setSearchTerm("")}
            className="mt-4 px-6 py-2 bg-white text-blue-600 font-bold rounded-xl border border-blue-100 hover:bg-blue-50 transition-colors shadow-sm"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
};

export default SavedJobs;