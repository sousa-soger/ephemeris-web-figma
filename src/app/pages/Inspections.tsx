import { useState } from 'react';
import { Plus, Search, ClipboardCheck, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const inspectionTemplates = [
  { id: 1, name: 'Woodwind Checklist', appliesTo: 'Woodwind', items: 12 },
  { id: 2, name: 'Brass Checklist', appliesTo: 'Brass', items: 10 },
  { id: 3, name: 'Percussion Checklist', appliesTo: 'Percussion', items: 8 },
  { id: 4, name: 'Sound & Light Checklist', appliesTo: 'Sound/Light', items: 9 },
];

const recentInspections = [
  {
    id: 1,
    assetTag: 'CLR-003',
    assetName: 'Clarinet - Buffet R13',
    template: 'Woodwind Checklist',
    inspector: 'Sarah Chen',
    date: '2026-05-18',
    result: 'Pass',
    notes: 'All checks passed. Minor pad wear noted.',
    needsRepair: false,
  },
  {
    id: 2,
    assetTag: 'TRB-007',
    assetName: 'Trombone - Yamaha YSL-448G',
    template: 'Brass Checklist',
    inspector: 'Michael Ross',
    date: '2026-05-17',
    result: 'Pass',
    notes: 'Good condition. Slide lubricated.',
    needsRepair: false,
  },
  {
    id: 3,
    assetTag: 'TPT-009',
    assetName: 'Trumpet - Bach TR300H2',
    template: 'Brass Checklist',
    inspector: 'Admin User',
    date: '2026-05-15',
    result: 'Fail',
    notes: 'Valve 2 sticky. Requires professional service.',
    needsRepair: true,
  },
  {
    id: 4,
    assetTag: 'FRH-005',
    assetName: 'French Horn - Holton H179',
    template: 'Brass Checklist',
    inspector: 'Lisa Anderson',
    date: '2026-05-14',
    result: 'Warning',
    notes: 'Minor valve wear. Monitor for next 2 months.',
    needsRepair: false,
  },
];

export default function Inspections() {
  const [searchTerm, setSearchTerm] = useState('');

  const stats = {
    total: recentInspections.length,
    pass: recentInspections.filter((i) => i.result === 'Pass').length,
    warning: recentInspections.filter((i) => i.result === 'Warning').length,
    fail: recentInspections.filter((i) => i.result === 'Fail').length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium mb-2">Inspections</h1>
          <p className="text-muted-foreground">Manage inspection checklists and history</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-card border border-border text-foreground rounded-xl hover:bg-accent transition-colors">
            Manage Templates
          </button>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2">
            <Plus size={18} />
            New Inspection
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <ClipboardCheck size={20} className="text-primary" />
            <span className="text-2xl font-medium">{stats.total}</span>
          </div>
          <div className="text-sm text-muted-foreground">Total Inspections</div>
        </div>
        <div className="metallic-glass border border-green-500/20 rounded-xl p-4 bg-green-500/5">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle size={20} className="text-green-600" />
            <span className="text-2xl font-medium text-green-600">{stats.pass}</span>
          </div>
          <div className="text-sm text-green-600">Passed</div>
        </div>
        <div className="metallic-glass border border-amber-500/20 rounded-xl p-4 bg-amber-500/5">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle size={20} className="text-amber-600" />
            <span className="text-2xl font-medium text-amber-600">{stats.warning}</span>
          </div>
          <div className="text-sm text-amber-600">Warning</div>
        </div>
        <div className="metallic-glass border border-red-500/20 rounded-xl p-4 bg-red-500/5">
          <div className="flex items-center gap-3 mb-2">
            <XCircle size={20} className="text-red-600" />
            <span className="text-2xl font-medium text-red-600">{stats.fail}</span>
          </div>
          <div className="text-sm text-red-600">Failed</div>
        </div>
      </div>

      {/* Inspection Templates */}
      <div>
        <h2 className="text-lg font-medium mb-4">Inspection Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {inspectionTemplates.map((template) => (
            <div key={template.id} className="metallic-glass border border-border rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <ClipboardCheck size={24} className="text-primary" />
                <span className="text-xs text-muted-foreground">{template.items} items</span>
              </div>
              <h3 className="font-medium mb-1">{template.name}</h3>
              <p className="text-sm text-muted-foreground">{template.appliesTo}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Inspections */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium">Recent Inspections</h2>
          <div className="relative max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              type="text"
              placeholder="Search inspections..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg focus:border-ring focus:outline-none transition-colors text-sm"
            />
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-accent/50 border-b border-border">
                <tr>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Asset</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Template</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Inspector</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Date</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Result</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Notes</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Repair Needed</th>
                </tr>
              </thead>
              <tbody>
                {recentInspections.map((inspection) => (
                  <tr key={inspection.id} className="border-b border-border hover:bg-accent/30 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-mono text-sm font-medium">{inspection.assetTag}</div>
                        <div className="text-sm text-muted-foreground">{inspection.assetName}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">{inspection.template}</td>
                    <td className="px-6 py-4 text-sm">{inspection.inspector}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{inspection.date}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-medium border inline-flex items-center gap-1.5 ${
                          inspection.result === 'Pass'
                            ? 'bg-green-500/10 text-green-600 border-green-500/20'
                            : inspection.result === 'Warning'
                            ? 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                            : 'bg-red-500/10 text-red-600 border-red-500/20'
                        }`}
                      >
                        {inspection.result === 'Pass' ? (
                          <CheckCircle size={12} />
                        ) : inspection.result === 'Warning' ? (
                          <AlertCircle size={12} />
                        ) : (
                          <XCircle size={12} />
                        )}
                        {inspection.result}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm max-w-xs">{inspection.notes}</td>
                    <td className="px-6 py-4">
                      {inspection.needsRepair ? (
                        <span className="px-2.5 py-1 bg-red-500/10 text-red-600 border border-red-500/20 rounded-md text-xs font-medium">
                          Yes
                        </span>
                      ) : (
                        <span className="text-sm text-muted-foreground">No</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
