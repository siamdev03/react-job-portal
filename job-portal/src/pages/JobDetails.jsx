import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Briefcase, DollarSign, Globe, Clock, CheckCircle } from 'lucide-react';

const JobDetails = ({ jobs, onApply, applied }) => {
  const { id } = useParams();
  const job = jobs.find((j) => String(j.id) === String(id));
  
  const hasApplied = applied.includes(job?.id);

  if (!job) return <div className="p-20 text-center font-bold">Job Not Found</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-gray-500 mb-8 hover:text-blue-600 transition-colors font-semibold">
        <ArrowLeft size={18} /> Back to Listings
      </Link>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 md:p-12 border-b border-gray-50 bg-gradient-to-br from-white to-blue-50/20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md">{job.category}</span>
                <div className="flex items-center gap-1.5 text-gray-400 text-sm font-medium"><Clock size={14} /> {job.postedAt}</div>
              </div>
              <h1 className="text-4xl font-black text-gray-900 mb-3">{job.title}</h1>
              <div className="flex items-center gap-2 text-2xl text-blue-600 font-bold"><Globe size={24} /> {job.company}</div>
            </div>
            <button 
              onClick={() => onApply(job.id)}
              disabled={hasApplied}
              className={`px-8 py-4 rounded-2xl font-black text-xl transition-all shadow-xl 
                ${hasApplied 
                  ? "bg-green-100 text-green-700 cursor-default shadow-none border border-green-200" 
                  : "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-100 active:scale-[0.98]"}`}
            >
              {hasApplied ? (
                <span className="flex items-center gap-2"><CheckCircle size={20} /> Application Sent</span>
              ) : "Apply Now"}
            </button>
          </div>
        </div>

        <div className="p-8 md:p-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">About the position</h2>
          <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">{job.description}</p>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;