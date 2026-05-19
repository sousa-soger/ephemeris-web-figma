import { Package, Search, Plus } from 'lucide-react';

export default function Assets() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium mb-2">Assets</h1>
          <p className="text-muted-foreground">Manage physical assets and assignment history</p>
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2">
          <Plus size={18} />
          Add Asset
        </button>
      </div>

      <div className="bg-card border border-border rounded-xl p-12 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Package size={32} className="text-primary" />
          </div>
          <h3 className="text-xl font-medium">Asset Management</h3>
          <p className="text-muted-foreground">
            Track physical assets including music stands, uniforms, folders, and equipment with full assignment and inspection history.
          </p>
        </div>
      </div>
    </div>
  );
}
