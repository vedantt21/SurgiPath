import { Filter, Download, ChevronLeft, ChevronRight, MoreVertical, Link2, Scissors, Thermometer, Heart, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { InventoryItem } from '../types';

const mockItems: InventoryItem[] = [
  {
    id: '1',
    name: 'Titanium Hemoclip (Small)',
    ref: '#THC-092-S',
    category: 'Vascular Closure',
    quantity: 42,
    location: 'Shelf B-14 / T3',
    status: 'In Stock',
    icon: 'scissors'
  },
  {
    id: '2',
    name: 'Absorbable Suture 3-0',
    ref: '#ABS-V-30',
    category: 'Consumables',
    quantity: 8,
    location: 'Primary Depot',
    status: 'Low Stock',
    icon: 'thermometer'
  },
  {
    id: '3',
    name: 'Bio-Prosthetic Valve v4',
    ref: '#BPV-901-XL',
    category: 'Cardiac Implants',
    quantity: 0,
    location: 'Not in Theatre',
    status: 'Out of Stock',
    icon: 'heart'
  },
  {
    id: '4',
    name: 'ECG Lead Set (Disposable)',
    ref: '#ECG-55-D',
    category: 'Monitoring',
    quantity: 120,
    location: 'Cabinet D-08',
    status: 'In Stock',
    icon: 'activity'
  }
];

const IconMap: Record<string, any> = {
  scissors: Scissors,
  thermometer: Thermometer,
  heart: Heart,
  activity: Activity
};

export default function InventoryTable() {
  return (
    <section className="px-8 pb-12 flex-1">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-100">
          <div>
            <h3 className="font-headline font-bold text-blue-950">Active Inventory Management</h3>
            <p className="text-xs text-slate-500 mt-0.5">Live status of critical surgical components</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-100 transition-colors">
              <Filter size={14} />
              Filter
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-100 transition-colors">
              <Download size={14} />
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Item Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockItems.map((item) => {
                const Icon = IconMap[item.icon] || Package;
                return (
                  <motion.tr 
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="group hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded flex items-center justify-center ${
                          item.status === 'Out of Stock' ? 'bg-red-50 text-red-600' : 
                          item.status === 'Low Stock' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                        }`}>
                          <Icon size={16} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-blue-950">{item.name}</p>
                          <p className="text-[10px] text-slate-400 font-medium">{item.ref}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-xs font-medium text-slate-600">{item.category}</span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-bold ${
                          item.status === 'Out of Stock' ? 'text-red-700' : 
                          item.status === 'Low Stock' ? 'text-amber-700' : 'text-blue-950'
                        }`}>{item.quantity}</span>
                        <span className="text-[10px] text-slate-400">units</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-1.5 text-xs text-slate-600">
                        <span className="text-slate-400 text-sm">📍</span>
                        <span>{item.location}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tighter ${
                        item.status === 'In Stock' ? 'bg-green-50 text-green-700' :
                        item.status === 'Low Stock' ? 'bg-amber-50 text-amber-700' :
                        'bg-red-50 text-red-700'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex justify-end items-center gap-4">
                        <button className="text-slate-400 hover:text-blue-600 transition-colors">
                          <Link2 size={18} />
                        </button>
                        <button className="text-slate-400 hover:text-blue-950 transition-colors">
                          <MoreVertical size={18} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center">
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Showing 1-4 of 148 items</p>
          <div className="flex gap-1">
            <button className="w-8 h-8 rounded border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-white transition-colors">
              <ChevronLeft size={14} />
            </button>
            <button className="w-8 h-8 rounded bg-blue-900 text-white flex items-center justify-center text-xs font-bold">1</button>
            <button className="w-8 h-8 rounded border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-white transition-colors text-xs font-bold">2</button>
            <button className="w-8 h-8 rounded border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-white transition-colors">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
