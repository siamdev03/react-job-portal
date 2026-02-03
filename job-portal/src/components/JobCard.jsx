import { Link } from 'react-router-dom';
import { MapPin, Briefcase, DollarSign, Clock, Trash2, Heart } from 'lucide-react';

const JobCard = ({ job, onDelete, onToggleFavorite, isFavorite }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col h-full relative group">
      
      <div className="absolute top-4 right-4 flex gap-2">
        {/* Favorite Toggle */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(job.id);
          }}
          className={`p-2 rounded-xl transition-all ${
            isFavorite ? "text-red-500 bg-red-50" : "text-gray-300 hover:text-red-400 hover:bg-gray-50"
          }`}
        >
          <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        {/* Delete Action */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            onDelete();
          }}
          className="p-2 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={20} />
        </button>
      </div>

      <div className="mb-4 pr-20">
        <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-1 rounded mb-2 inline-block">
          {job.category}
        </span>
        <h3 className="text-xl font-bold text-gray-900 leading-tight">{job.title}</h3>
        <p className="text-gray-500 font-medium">{job.company}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm text-gray-500 mb-6 flex-grow">
        <div className="flex items-center gap-2"><MapPin size={14} /> {job.location}</div>
        <div className="flex items-center gap-2"><DollarSign size={14} /> {job.salary}</div>
        <div className="flex items-center gap-2"><Briefcase size={14} /> {job.type}</div>
        <div className="flex items-center gap-2"><Clock size={14} /> {job.postedAt}</div>
      </div>

      <Link 
        to={`/job/${job.id}`} 
        className="w-full text-center bg-gray-900 text-white py-2.5 rounded-xl font-bold hover:bg-gray-800 transition-colors"
      >
        View Details
      </Link>
    </div>
  );
};

export default JobCard;