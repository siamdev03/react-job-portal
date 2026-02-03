import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Calendar, StickyNote, AlertCircle, Timer, Target, BarChart3, Trophy } from 'lucide-react';

const AppliedJobs = ({ jobs, applied, onUpdateStatus, onUpdateNotes, onUpdateDeadline }) => {
  
  // --- Dashboard Logic ---
  const total = applied.length;
  const interviewing = applied.filter(a => a.status === 'Interviewing').length;
  const accepted = applied.filter(a => a.status === 'Accepted').length;
  const rejected = applied.filter(a => a.status === 'Rejected').length;
  const activeCount = total - (accepted + rejected);
  
  const interviewRate = total > 0 ? Math.round((interviewing / total) * 100) : 0;
  const successRate = total > 0 ? Math.round((accepted / total) * 100) : 0;

  // --- List Logic (Join Data & Sort by Date) ---
  const appliedList = applied.map(app => {
    const jobData = jobs.find(j => j.id === app.id);
    return jobData ? { ...jobData, ...app } : null;
  })
  .filter(Boolean)
  .sort((a, b) => {
    if (!a.deadline) return 1;
    if (!b.deadline) return -1;
    return new Date(a.deadline) - new Date(b.deadline);
  });

  const statusConfig = {
    'Pending': 'bg-yellow-50 text-yellow-700 border-yellow-200',
    'Reviewed': 'bg-blue-50 text-blue-700 border-blue-200',
    'Interviewing': 'bg-purple-50 text-purple-700 border-purple-200',
    'Accepted': 'bg-green-50 text-green-700 border-green-200',
    'Rejected': 'bg-red-50 text-red-700 border-red-200',
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Performance Tracker</h1>
        <p className="text-gray-500 font-medium">Real-time metrics from your application pipeline.</p>
      </div>

      {/* --- STATS BAR --- */}
      {total > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-7 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-5">
            <div className="bg-purple-100 p-4 rounded-2xl text-purple-600"><Target size={28} /></div>
            <div>
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Interview Rate</p>
              <h2 className="text-3xl font-black text-gray-900">{interviewRate}%</h2>
            </div>
          </div>
          <div className="bg-white p-7 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-5">
            <div className="bg-blue-100 p-4 rounded-2xl text-blue-600"><BarChart3 size={28} /></div>
            <div>
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Active Search</p>
              <h2 className="text-3xl font-black text-gray-900">{activeCount} <span className="text-sm text-gray-400 font-bold">Roles</span></h2>
            </div>
          </div>
          <div className="bg-white p-7 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-5">
            <div className="bg-green-100 p-4 rounded-2xl text-green-600"><Trophy size={28} /></div>
            <div>
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Success Rate</p>
              <h2 className="text-3xl font-black text-gray-900">{successRate}%</h2>
            </div>
          </div>
        </div>
      )}

      {/* --- PRIORITY LIST --- */}
      <div className="grid gap-8">
        {appliedList.length > 0 ? (
          appliedList.map(job => {
            const isOverdue = job.deadline && new Date(job.deadline) < new Date().setHours(0,0,0,0);
            return (
              <div key={job.id} className={`bg-white rounded-[2.5rem] border transition-all overflow-hidden flex flex-col shadow-sm ${isOverdue ? 'border-red-200 ring-2 ring-red-50' : 'border-gray-100'}`}>
                <div className="p-8 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <div className={`p-4 rounded-2xl ${isOverdue ? 'bg-red-100 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                      <Briefcase size={32} />
                    </div>
                    <div>
                      <h3 className="font-bold text-2xl text-gray-900 leading-tight">{job.title}</h3>
                      <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">{job.company}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex flex-col gap-1 min-w-[160px]">
                      <label className="text-[9px] font-black uppercase text-gray-400 ml-1 flex items-center gap-1"><Timer size={12} /> Milestone</label>
                      <input 
                        type="date"
                        value={job.deadline || ""}
                        onChange={(e) => onUpdateDeadline(job.id, e.target.value)}
                        className={`text-xs font-bold px-4 py-3 rounded-xl border-2 outline-none transition-all ${isOverdue ? 'border-red-200 bg-red-50 text-red-700' : 'border-gray-100 bg-white text-gray-600 focus:border-blue-200'}`}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-black uppercase text-gray-400 ml-1">Stage</label>
                      <select 
                        value={job.status}
                        onChange={(e) => onUpdateStatus(job.id, e.target.value)}
                        className={`text-xs font-black uppercase tracking-widest px-5 py-3 rounded-xl border-2 outline-none cursor-pointer transition-all ${statusConfig[job.status]}`}
                      >
                        {Object.keys(statusConfig).map(status => <option key={status} value={status}>{status}</option>)}
                      </select>
                    </div>
                    <Link to={`/job/${job.id}`} className="p-4 bg-gray-50 rounded-2xl text-gray-400 hover:text-blue-600 transition-all self-end"><ArrowRight size={24} /></Link>
                  </div>
                </div>

                <div className="bg-gray-50/50 p-8 border-t border-gray-50">
                  <div className="flex items-center gap-2 mb-3 text-gray-400">
                    <StickyNote size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Private Workspace</span>
                  </div>
                  <textarea 
                    placeholder="Add interview reflections or salary details..."
                    value={job.notes}
                    onChange={(e) => onUpdateNotes(job.id, e.target.value)}
                    className="w-full bg-white border border-gray-100 rounded-2xl p-5 text-sm text-gray-600 outline-none focus:ring-4 focus:ring-blue-500/5 transition-all resize-none h-24 shadow-inner"
                  />
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
            <p className="text-gray-400 font-medium">No tracking data yet. Start your journey by applying!</p>
            <Link to="/" className="text-blue-600 font-bold mt-2 inline-block hover:underline">Browse Listings →</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppliedJobs;