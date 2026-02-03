import { useState } from 'react';
import JobCard from '../components/JobCard';
import { CATEGORIES } from '../data/jobs';
import { Filter, Search } from 'lucide-react';

const JobFeed = ({ jobs, favorites, onToggleFavorite, onDeleteJob }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || job.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-black mb-6">Discover Your Path</h1>
        <input 
          type="text" 
          placeholder="Search jobs by title or company..." 
          className="w-full max-w-xl p-4 rounded-2xl border border-gray-200 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </header>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 space-y-1">
          <p className="font-bold text-gray-400 text-[10px] uppercase mb-4 tracking-[0.2em] px-4">Categories</p>
          {CATEGORIES.map(cat => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat)}
              className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 ${
                selectedCategory === cat 
                ? "bg-blue-600 text-white font-bold shadow-lg shadow-blue-100" 
                : "text-gray-600 hover:bg-white hover:shadow-sm"
              }`}
            >
              {cat}
            </button>
          ))}
        </aside>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-grow">
          {filteredJobs.map(job => (
            <JobCard 
              key={job.id} 
              job={job} 
              isFavorite={favorites.includes(job.id)}
              onToggleFavorite={onToggleFavorite}
              onDelete={() => onDeleteJob(job.id)} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobFeed;