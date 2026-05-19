import { useState } from 'react';
import { Search, Plus, Filter, Package, AlertTriangle } from 'lucide-react';

const categories = ['All', 'Woodwind', 'Brass', 'Percussion', 'Strings', 'Keyboard', 'Sound', 'Accessory'];

const instrumentsData = [
  {
    id: 1,
    assetTag: 'TRB-007',
    name: 'Trombone',
    type: 'Tenor Trombone',
    category: 'Brass',
    brand: 'Yamaha',
    model: 'YSL-448G',
    serial: 'YA482736',
    assignedTo: 'Michael Ross',
    condition: 'Good',
    status: 'Assigned',
    location: 'In Use',
    lastServiced: '2026-03-15',
  },
  {
    id: 2,
    assetTag: 'CLR-003',
    name: 'Clarinet',
    type: 'Bb Clarinet',
    category: 'Woodwind',
    brand: 'Buffet Crampon',
    model: 'R13',
    serial: 'BC894521',
    assignedTo: 'Sarah Chen',
    condition: 'Excellent',
    status: 'Assigned',
    location: 'In Use',
    lastServiced: '2026-04-01',
  },
  {
    id: 3,
    assetTag: 'FRH-005',
    name: 'French Horn',
    type: 'Double French Horn',
    category: 'Brass',
    brand: 'Holton',
    model: 'H179',
    serial: 'HO765432',
    assignedTo: 'Lisa Anderson',
    condition: 'Fair',
    status: 'Assigned',
    location: 'In Use',
    lastServiced: '2026-02-20',
  },
  {
    id: 4,
    assetTag: 'FLT-012',
    name: 'Flute',
    type: 'C Flute',
    category: 'Woodwind',
    brand: 'Gemeinhardt',
    model: '3OB',
    serial: 'GM345678',
    assignedTo: '-',
    condition: 'Good',
    status: 'Available',
    location: 'Storage Room A',
    lastServiced: '2026-01-10',
  },
  {
    id: 5,
    assetTag: 'TMP-001',
    name: 'Timpani',
    type: 'Concert Timpani 32"',
    category: 'Percussion',
    brand: 'Ludwig',
    model: 'LKS403PG',
    serial: 'LU123456',
    assignedTo: 'David Park',
    condition: 'Good',
    status: 'Assigned',
    location: 'Rehearsal Hall',
    lastServiced: '2026-04-10',
  },
  {
    id: 6,
    assetTag: 'TPT-009',
    name: 'Trumpet',
    type: 'Bb Trumpet',
    category: 'Brass',
    brand: 'Bach',
    model: 'TR300H2',
    serial: 'BA987654',
    assignedTo: '-',
    condition: 'Needs Repair',
    status: 'In Repair',
    location: 'Repair Shop',
    lastServiced: '2025-12-15',
  },
];

const statusColors = {
  Available: 'green',
  Assigned: 'blue',
  'In Repair': 'amber',
  Retired: 'gray',
  Lost: 'red',
  'Pending Inspection': 'amber',
};

const conditionColors = {
  Excellent: 'green',
  Good: 'green',
  Fair: 'amber',
  'Needs Repair': 'red',
  Poor: 'red',
};

export default function Instruments() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInstruments = instrumentsData.filter((instrument) => {
    const matchesCategory = selectedCategory === 'All' || instrument.category === selectedCategory;
    const matchesSearch =
      instrument.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      instrument.assetTag.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (instrument.assignedTo && instrument.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const stats = {
    total: instrumentsData.length,
    assigned: instrumentsData.filter((i) => i.status === 'Assigned').length,
    available: instrumentsData.filter((i) => i.status === 'Available').length,
    inRepair: instrumentsData.filter((i) => i.status === 'In Repair').length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium mb-2">Instruments</h1>
          <p className="text-muted-foreground">Manage band instruments and equipment</p>
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2">
          <Plus size={18} />
          Add Instrument
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <Package size={20} className="text-primary" />
            <span className="text-2xl font-medium">{stats.total}</span>
          </div>
          <div className="text-sm text-muted-foreground">Total Instruments</div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className="text-2xl font-medium">{stats.assigned}</span>
          </div>
          <div className="text-sm text-muted-foreground">Assigned</div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-2xl font-medium">{stats.available}</span>
          </div>
          <div className="text-sm text-muted-foreground">Available</div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle size={20} className="text-amber-500" />
            <span className="text-2xl font-medium">{stats.inRepair}</span>
          </div>
          <div className="text-sm text-muted-foreground">In Repair</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4 items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input
            type="text"
            placeholder="Search instruments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl focus:border-ring focus:outline-none transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-foreground hover:bg-accent'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Instruments Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-accent/50 border-b border-border">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Asset Tag</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Instrument</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Category</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Brand/Model</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Assigned To</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Condition</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Location</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Last Serviced</th>
              </tr>
            </thead>
            <tbody>
              {filteredInstruments.map((instrument) => {
                const statusColor = statusColors[instrument.status as keyof typeof statusColors];
                const conditionColor = conditionColors[instrument.condition as keyof typeof conditionColors];
                return (
                  <tr key={instrument.id} className="border-b border-border hover:bg-accent/30 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm font-medium">{instrument.assetTag}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium">{instrument.name}</div>
                        <div className="text-sm text-muted-foreground">{instrument.type}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">{instrument.category}</td>
                    <td className="px-6 py-4 text-sm">
                      <div>{instrument.brand}</div>
                      <div className="text-muted-foreground">{instrument.model}</div>
                    </td>
                    <td className="px-6 py-4 text-sm">{instrument.assignedTo || '-'}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                          conditionColor === 'green'
                            ? 'bg-green-500/10 text-green-600 border-green-500/20'
                            : conditionColor === 'amber'
                            ? 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                            : 'bg-red-500/10 text-red-600 border-red-500/20'
                        }`}
                      >
                        {instrument.condition}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                          statusColor === 'green'
                            ? 'bg-green-500/10 text-green-600 border-green-500/20'
                            : statusColor === 'blue'
                            ? 'bg-blue-500/10 text-blue-600 border-blue-500/20'
                            : statusColor === 'amber'
                            ? 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                            : statusColor === 'red'
                            ? 'bg-red-500/10 text-red-600 border-red-500/20'
                            : 'bg-gray-500/10 text-gray-600 border-gray-500/20'
                        }`}
                      >
                        {instrument.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">{instrument.location}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{instrument.lastServiced}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
