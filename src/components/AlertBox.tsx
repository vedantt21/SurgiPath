import { AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export default function AlertBox() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 bg-red-50 rounded-xl p-6 flex gap-5 border border-red-100"
    >
      <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center text-red-600 shadow-sm">
        <AlertTriangle size={24} />
      </div>
      <div>
        <h2 className="font-headline font-bold text-red-900 text-lg leading-tight">Critical Stock Shortage</h2>
        <p className="text-red-800/80 text-sm mt-1 max-w-lg">
          3 items are missing for today's "Aortic Valve Replacement" scheduled at 14:00. Immediate intervention required.
        </p>
        <div className="mt-4 flex gap-3">
          <button className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded shadow-sm hover:bg-red-700 transition-colors">
            Emergency Order
          </button>
          <button className="bg-white text-red-900 text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded border border-red-100 hover:bg-red-50 transition-colors">
            View Surgery Requirements
          </button>
        </div>
      </div>
    </motion.div>
  );
}
