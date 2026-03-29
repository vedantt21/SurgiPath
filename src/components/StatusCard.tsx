import { motion } from 'motion/react';

export default function StatusCard() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full md:w-80 bg-slate-100/50 rounded-xl p-6 flex flex-col justify-between border border-slate-200/50"
    >
      <div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global Status</p>
        <h3 className="font-headline font-extrabold text-blue-950 text-2xl mt-1">94.2% Ready</h3>
      </div>
      <div className="space-y-3 mt-4">
        <div className="flex justify-between items-center">
          <span className="text-xs font-medium text-slate-600">Low Stock Items</span>
          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">12 Items</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs font-medium text-slate-600">Pending Deliveries</span>
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">4 Shipments</span>
        </div>
      </div>
    </motion.div>
  );
}
