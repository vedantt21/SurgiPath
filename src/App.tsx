import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import AlertBox from './components/AlertBox';
import StatusCard from './components/StatusCard';
import InventoryTable from './components/InventoryTable';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f7f9fb] font-sans text-slate-900">
      <Sidebar />
      <TopBar />
      
      <main className="ml-64 pt-16 min-h-screen flex flex-col">
        {/* Alerts & Critical Items Header */}
        <section className="px-8 py-8">
          <div className="flex flex-col md:flex-row gap-6">
            <AlertBox />
            <StatusCard />
          </div>
        </section>

        {/* Inventory Table Section */}
        <InventoryTable />

        {/* Footer */}
        <footer className="flex flex-row justify-between items-center px-12 py-6 mt-auto border-t border-slate-200/50 bg-slate-50/50 w-full text-[10px] tracking-wide">
          <div className="text-slate-500 font-medium">
            © 2026 SurgiPath Pro. Version 2.4.1-Clinical
          </div>
          <div className="flex gap-6">
            <a className="text-slate-400 hover:text-blue-600 transition-colors" href="#">Hospital Protocols</a>
            <a className="text-slate-400 hover:text-blue-600 transition-colors" href="#">Technical Support</a>
            <a className="text-slate-400 hover:text-blue-600 transition-colors" href="#">Privacy Policy</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
