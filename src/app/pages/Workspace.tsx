import { FileMusic, Pin, Clock, HardDrive } from 'lucide-react';

export default function Workspace() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-medium mb-2">Local Workspace</h1>
        <p className="text-muted-foreground">Access your saved and offline music PDFs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="metallic-glass border border-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Pin size={20} className="text-primary" />
            <h3 className="font-medium">Pinned Sheets</h3>
          </div>
          <p className="text-sm text-muted-foreground">Your most frequently used music sheets</p>
        </div>

        <div className="metallic-glass border border-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Clock size={20} className="text-primary" />
            <h3 className="font-medium">Recently Opened</h3>
          </div>
          <p className="text-sm text-muted-foreground">PDFs you've accessed recently</p>
        </div>

        <div className="metallic-glass border border-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <HardDrive size={20} className="text-primary" />
            <h3 className="font-medium">Offline Available</h3>
          </div>
          <p className="text-sm text-muted-foreground">Downloaded for offline access</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-12 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <FileMusic size={32} className="text-primary" />
          </div>
          <h3 className="text-xl font-medium">Your Workspace is Empty</h3>
          <p className="text-muted-foreground">
            Pin or download PDFs from the Music Library to access them quickly here.
          </p>
        </div>
      </div>
    </div>
  );
}
