import { useState } from 'react';
import { Search, Plus, AlertCircle, Package } from 'lucide-react';

const inventoryData = [
  {
    id: 1,
    itemName: 'Clarinet Reeds (2.5)',
    category: 'Reeds & Mouthpieces',
    instrumentFamily: 'Woodwind',
    quantity: 4,
    unit: 'box',
    minimumStock: 20,
    location: 'Storage Room A - Shelf 2',
    assignedTo: '-',
    lastUpdated: '2026-05-18',
    status: 'Out of Stock',
    notes: 'Urgent restock needed',
  },
  {
    id: 2,
    itemName: 'Valve Oil',
    category: 'Maintenance',
    instrumentFamily: 'Brass',
    quantity: 8,
    unit: 'bottle',
    minimumStock: 15,
    location: 'Storage Room A - Shelf 1',
    assignedTo: '-',
    lastUpdated: '2026-05-15',
    status: 'Low Stock',
    notes: '',
  },
  {
    id: 3,
    itemName: 'Drum Sticks (5A)',
    category: 'Sticks & Mallets',
    instrumentFamily: 'Percussion',
    quantity: 12,
    unit: 'pair',
    minimumStock: 30,
    location: 'Percussion Storage',
    assignedTo: '-',
    lastUpdated: '2026-05-12',
    status: 'Low Stock',
    notes: '',
  },
  {
    id: 4,
    itemName: 'Music Stands',
    category: 'Accessories',
    instrumentFamily: 'General',
    quantity: 52,
    unit: 'unit',
    minimumStock: 50,
    location: 'Equipment Room',
    assignedTo: '-',
    lastUpdated: '2026-05-10',
    status: 'In Stock',
    notes: '',
  },
  {
    id: 5,
    itemName: 'Slide Grease',
    category: 'Maintenance',
    instrumentFamily: 'Brass',
    quantity: 22,
    unit: 'tube',
    minimumStock: 15,
    location: 'Storage Room A - Shelf 1',
    assignedTo: '-',
    lastUpdated: '2026-05-08',
    status: 'In Stock',
    notes: '',
  },
  {
    id: 6,
    itemName: 'Cork Grease',
    category: 'Maintenance',
    instrumentFamily: 'Woodwind',
    quantity: 18,
    unit: 'tube',
    minimumStock: 12,
    location: 'Storage Room A - Shelf 2',
    assignedTo: '-',
    lastUpdated: '2026-05-05',
    status: 'In Stock',
    notes: '',
  },
];

export default function Inventory() {
  const [searchTerm, setSearchTerm] = useState('');

  const stats = {
    total: inventoryData.length,
    inStock: inventoryData.filter((i) => i.status === 'In Stock').length,
    lowStock: inventoryData.filter((i) => i.status === 'Low Stock').length,
    outOfStock: inventoryData.filter((i) => i.status === 'Out of Stock').length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium mb-2">Inventory</h1>
          <p className="text-muted-foreground">Track consumables, accessories, and stock items</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-card border border-border text-foreground rounded-xl hover:bg-accent transition-colors flex items-center gap-2">
            Import/Export
          </button>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2">
            <Plus size={18} />
            Add Item
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <Package size={20} className="text-primary" />
            <span className="text-2xl font-medium">{stats.total}</span>
          </div>
          <div className="text-sm text-muted-foreground">Total Items</div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-2xl font-medium">{stats.inStock}</span>
          </div>
          <div className="text-sm text-muted-foreground">In Stock</div>
        </div>
        <div className="metallic-glass border border-amber-500/20 rounded-xl p-4 bg-amber-500/5">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle size={20} className="text-amber-600" />
            <span className="text-2xl font-medium text-amber-600">{stats.lowStock}</span>
          </div>
          <div className="text-sm text-amber-600">Low Stock</div>
        </div>
        <div className="metallic-glass border border-red-500/20 rounded-xl p-4 bg-red-500/5">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle size={20} className="text-red-600" />
            <span className="text-2xl font-medium text-red-600">{stats.outOfStock}</span>
          </div>
          <div className="text-sm text-red-600">Out of Stock</div>
        </div>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input
            type="text"
            placeholder="Search inventory..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl focus:border-ring focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-accent/50 border-b border-border">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Item Name</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Category</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Instrument Family</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Quantity</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Unit</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Min Stock</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Location</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventoryData.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-accent/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium">{item.itemName}</div>
                    {item.notes && <div className="text-xs text-muted-foreground mt-1">{item.notes}</div>}
                  </td>
                  <td className="px-6 py-4 text-sm">{item.category}</td>
                  <td className="px-6 py-4 text-sm">{item.instrumentFamily}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{item.quantity}</span>
                      <div className="flex-1 max-w-[60px] h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            item.status === 'Out of Stock'
                              ? 'bg-red-500'
                              : item.status === 'Low Stock'
                              ? 'bg-amber-500'
                              : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min((item.quantity / item.minimumStock) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{item.unit}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{item.minimumStock}</td>
                  <td className="px-6 py-4 text-sm">{item.location}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                        item.status === 'In Stock'
                          ? 'bg-green-500/10 text-green-600 border-green-500/20'
                          : item.status === 'Low Stock'
                          ? 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                          : 'bg-red-500/10 text-red-600 border-red-500/20'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-sm text-primary hover:underline">Adjust</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
