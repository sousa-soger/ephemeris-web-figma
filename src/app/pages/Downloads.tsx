import { Download, Folder, FileText, Filter } from 'lucide-react';

export default function Downloads() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-medium mb-2">Downloads</h1>
        <p className="text-muted-foreground">Bulk download music PDFs with part filters</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-12 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Download size={32} className="text-primary" />
          </div>
          <h3 className="text-xl font-medium">Multi-Download Workflow</h3>
          <p className="text-muted-foreground">
            Select folders and filter by instrument parts to download multiple PDFs at once.
          </p>
          <button className="px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity">
            Start Download Workflow
          </button>
        </div>
      </div>
    </div>
  );
}
