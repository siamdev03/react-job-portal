import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import JobFeed from './pages/JobFeed';
import JobDetails from './pages/JobDetails';
import PostJob from './pages/PostJob';
import SavedJobs from './pages/SavedJobs';
import AppliedJobs from './pages/AppliedJobs';
import { MOCK_JOBS as INITIAL_JOBS } from './data/jobs';

function App() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem('portal_jobs');
    return saved ? JSON.parse(saved) : INITIAL_JOBS;
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('portal_favs');
    return saved ? JSON.parse(saved) : [];
  });

  const [applied, setApplied] = useState(() => {
    const saved = localStorage.getItem('portal_applied');
    return saved ? JSON.parse(saved) : [];
  });

  const [lastSaved, setLastSaved] = useState(() => localStorage.getItem('portal_last_saved') || null);

  useEffect(() => {
    localStorage.setItem('portal_jobs', JSON.stringify(jobs));
    localStorage.setItem('portal_favs', JSON.stringify(favorites));
    localStorage.setItem('portal_applied', JSON.stringify(applied));
    
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    localStorage.setItem('portal_last_saved', now);
    setLastSaved(now);
  }, [jobs, favorites, applied]);

  const addJob = (newJob) => {
    const jobWithId = { ...newJob, id: Date.now(), postedAt: 'Just now' };
    setJobs([jobWithId, ...jobs]);
  };

  const deleteJob = (id) => {
    if (window.confirm("Delete this listing?")) {
      setJobs(prev => prev.filter(j => j.id !== id));
      setFavorites(prev => prev.filter(favId => favId !== id));
      setApplied(prev => prev.filter(app => app.id !== id));
    }
  };

  const toggleFavorite = (jobId) => {
    setFavorites(prev => prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]);
  };

  const applyToJob = (jobId) => {
    if (!applied.find(app => app.id === jobId)) {
      setApplied(prev => [...prev, {
        id: jobId,
        status: 'Pending',
        notes: '',
        deadline: '',
        appliedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      }]);
    }
  };

  const updateStatus = (jobId, newStatus) => {
    setApplied(prev => prev.map(app => app.id === jobId ? { ...app, status: newStatus } : app));
  };

  const updateNotes = (jobId, newNotes) => {
    setApplied(prev => prev.map(app => app.id === jobId ? { ...app, notes: newNotes } : app));
  };

  const updateDeadline = (jobId, newDeadline) => {
    setApplied(prev => prev.map(app => app.id === jobId ? { ...app, deadline: newDeadline } : app));
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col">
        <nav className="bg-white border-b border-gray-100 py-4 px-6 flex justify-between items-center sticky top-0 z-50">
          <Link to="/" className="text-2xl font-extrabold text-blue-600">Job<span className="text-gray-900">Portal</span></Link>
          <div className="flex gap-6 items-center">
            {lastSaved && (
              <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-full border border-gray-100">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-tighter">Live Sync: {lastSaved}</span>
              </div>
            )}
            <Link to="/applied" className="text-xs font-bold text-gray-400 hover:text-blue-600 uppercase tracking-widest transition-colors">Tracker</Link>
            <Link to="/saved" className="text-xs font-bold text-gray-400 hover:text-blue-600 uppercase tracking-widest transition-colors">Saved</Link>
            <Link to="/post-job" className="bg-blue-600 text-white px-5 py-2 rounded-full font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100">Post Job</Link>
          </div>
        </nav>
        
        <main className="container mx-auto flex-grow">
          <Routes>
            <Route path="/" element={<JobFeed jobs={jobs} favorites={favorites} onToggleFavorite={toggleFavorite} onDeleteJob={deleteJob} />} />
            <Route path="/job/:id" element={<JobDetails jobs={jobs} onApply={applyToJob} applied={applied} />} />
            <Route path="/post-job" element={<PostJob onAddJob={addJob} />} />
            <Route path="/saved" element={<SavedJobs jobs={jobs} favorites={favorites} onToggleFavorite={toggleFavorite} onDeleteJob={deleteJob} />} />
            <Route path="/applied" element={
              <AppliedJobs 
                jobs={jobs} 
                applied={applied} 
                onUpdateStatus={updateStatus} 
                onUpdateNotes={updateNotes} 
                onUpdateDeadline={updateDeadline}
              />
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;