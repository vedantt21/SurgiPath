import { Search, Bell, Settings, User } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="fixed top-0 right-0 left-64 h-16 glass-header border-b border-slate-200/50 z-30 flex items-center justify-between px-8">
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            className="w-full bg-slate-100/50 border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400 transition-all" 
            placeholder="Search surgical catalogue or inventory..." 
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-slate-500">
          <button className="relative hover:bg-slate-100 p-2 rounded-full transition-colors">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
          </button>
          <button className="hover:bg-slate-100 p-2 rounded-full transition-colors">
            <Settings size={20} />
          </button>
        </div>
        <div className="h-8 w-[1px] bg-slate-200"></div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs font-bold text-blue-950">Dr. Aris Thorne</p>
            <p className="text-[10px] text-slate-500 uppercase font-semibold">Senior Surgeon</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
             <img 
                src="https://picsum.photos/seed/surgeon/100/100" 
                alt="Dr. Aris Thorne" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
             />
          </div>
        </div>
      </div>
    </header>
  );
}
