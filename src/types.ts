
export interface InventoryItem {
  id: string;
  name: string;
  ref: string;
  category: string;
  quantity: number;
  location: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  icon: string;
}

export interface GlobalStatus {
  readyPercentage: number;
  lowStockCount: number;
  pendingDeliveries: number;
}
