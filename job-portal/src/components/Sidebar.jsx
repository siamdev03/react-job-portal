import { NavLink } from 'react-router-dom';
import { Sparkles, FileText, CheckCircle2, Archive, Bookmark } from 'lucide-react';

const Sidebar = ({ appliedCount, jobsCount }) => {
  
  const navItems = [
    { section: 'RECOMMENDATIONS', items: [
      { to: '/', label: 'Jobs for you', icon: Sparkles, count: jobsCount },
      { to: '/saved', label: 'Saved Jobs', icon: Bookmark, count: null },
    ]},
    { section: 'APPLICATIONS', items: [
      { to: '/drafts', label: 'Draft', icon: FileText, count: 2 },
      { to: '/applied', label: 'Submitted', icon: CheckCircle2, count: appliedCount },
      { to: '/archived', label: 'Archived', icon: Archive, count: null },
    ]}
  ];

  return (
    <div className="sticky top-24 space-y-8">
      <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-[2rem] p-4 shadow-sm">
        {navItems.map((group, idx) => (
          <div key={idx} className={idx !== 0 ? 'mt-8' : ''}>
            <h3 className="px-4 text-[10px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-[0.2em] mb-4">
              {group.section}
            </h3>
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `
                    flex items-center justify-between px-4 py-3 rounded-2xl transition-all group
                    ${isActive 
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold' 
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50'}
                  `}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} className="transition-colors group-hover:text-blue-500" />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  {item.count !== null && (
                    <span className={`
                      text-[10px] px-2 py-0.5 rounded-full font-black
                      ${window.location.pathname === item.to 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}
                    `}>
                      {item.count}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {/* Help Card */}
      <div className="bg-blue-600 rounded-[2rem] p-6 text-white shadow-lg shadow-blue-200 dark:shadow-none">
        <p className="text-xs font-bold opacity-80 uppercase tracking-widest mb-2">Need help?</p>
        <p className="text-sm font-medium leading-relaxed mb-4">Our career coaches are ready to help you land your next role.</p>
        <button className="w-full bg-white text-blue-600 py-2.5 rounded-xl font-bold text-xs hover:bg-blue-50 transition-colors">
          Book a session
        </button>
      </div>
    </div>
  );
};

export default Sidebar;