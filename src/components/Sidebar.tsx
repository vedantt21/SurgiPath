import { 
  LayoutDashboard, 
  ClipboardList, 
  Package, 
  Settings, 
  FileText, 
  LifeBuoy,
  PlusCircle
} from 'lucide-react';
import { motion } from 'motion/react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: false },
  { icon: ClipboardList, label: 'Surgery Catalogue', active: false },
  { icon: Package, label: 'Inventory & Stock', active: true },
  { icon: Settings, label: 'Admin', active: false },
];

const footerItems = [
  { icon: FileText, label: 'Protocols' },
  { icon: LifeBuoy, label: 'Support' },
];

export default function Sidebar() {
  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-slate-50 flex flex-col py-8 px-4 gap-y-4 border-r border-slate-200/50 z-40">
      <div className="mb-8 px-2">
        <h1 className="font-headline font-extrabold text-blue-950 uppercase tracking-widest text-xs">SurgiPath Pro</h1>
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Clinical Command Center</p>
      </div>

      <nav className="flex flex-col gap-y-1">
        {navItems.map((item) => (
          <motion.a
            key={item.label}
            whileHover={{ x: 4 }}
            href="#"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
              item.active 
                ? 'bg-white text-blue-700 font-bold shadow-sm' 
                : 'text-slate-600 hover:text-blue-600'
            }`}
          >
            <item.icon size={18} strokeWidth={item.active ? 2.5 : 2} />
            <span className="text-sm">{item.label}</span>
          </motion.a>
        ))}
      </nav>

      <div className="mt-8 px-2">
        <button className="w-full action-gradient text-white py-3 rounded-md font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-blue-900/20 hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
          <PlusCircle size={14} />
          New Procedure
        </button>
      </div>

      <div className="mt-auto flex flex-col gap-y-1">
        {footerItems.map((item) => (
          <motion.a
            key={item.label}
            whileHover={{ x: 4 }}
            href="#"
            className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:text-blue-600 transition-colors"
          >
            <item.icon size={18} />
            <span className="text-sm">{item.label}</span>
          </motion.a>
        ))}
      </div>
    </aside>
  );
}
