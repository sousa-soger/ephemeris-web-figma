import { useState } from 'react';
import { Folder, FileText, Upload, Plus, Search, Grid3x3, List, Download, Eye, MoreVertical } from 'lucide-react';

const folders = [
  { id: 1, name: 'Brass', count: 24, icon: Folder },
  { id: 2, name: 'Woodwind', count: 32, icon: Folder },
  { id: 3, name: 'Percussion', count: 18, icon: Folder },
  { id: 4, name: 'Strings', count: 28, icon: Folder },
  { id: 5, name: 'Full Score', count: 15, icon: Folder },
  { id: 6, name: 'Concert Pieces', count: 42, icon: Folder },
];

const pdfs = [
  {
    id: 1,
    title: 'Beethoven - Symphony No. 5',
    composer: 'Ludwig van Beethoven',
    folder: 'Full Score',
    part: 'Score',
    uploadDate: '2026-05-15',
    size: '2.4 MB',
    tags: ['Classical', 'Symphony'],
  },
  {
    id: 2,
    title: 'Holst - The Planets',
    composer: 'Gustav Holst',
    folder: 'Brass',
    part: 'Trombone 1',
    uploadDate: '2026-05-14',
    size: '1.2 MB',
    tags: ['Classical', 'Suite'],
  },
  {
    id: 3,
    title: 'Gershwin - Rhapsody in Blue',
    composer: 'George Gershwin',
    folder: 'Woodwind',
    part: 'Clarinet',
    uploadDate: '2026-05-12',
    size: '1.8 MB',
    tags: ['Jazz', 'Concerto'],
  },
  {
    id: 4,
    title: 'Tchaikovsky - 1812 Overture',
    composer: 'Pyotr Tchaikovsky',
    folder: 'Percussion',
    part: 'Timpani',
    uploadDate: '2026-05-10',
    size: '0.9 MB',
    tags: ['Classical', 'Overture'],
  },
  {
    id: 5,
    title: 'Mozart - Eine Kleine Nachtmusik',
    composer: 'Wolfgang Mozart',
    folder: 'Strings',
    part: 'Violin 1',
    uploadDate: '2026-05-08',
    size: '1.1 MB',
    tags: ['Classical', 'Serenade'],
  },
];

export default function MusicPDFs() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium mb-2">Music PDFs</h1>
          <p className="text-muted-foreground">Organize and manage sheet music library</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-card border border-border text-foreground rounded-xl hover:bg-accent transition-colors flex items-center gap-2">
            <Plus size={18} />
            New Folder
          </button>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2">
            <Upload size={18} />
            Upload PDF
          </button>
        </div>
      </div>

      {/* Search and View Toggle */}
      <div className="flex gap-4 items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input
            type="text"
            placeholder="Search PDFs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl focus:border-ring focus:outline-none transition-colors"
          />
        </div>
        <div className="bg-card border border-border rounded-lg p-1 flex gap-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent'
            }`}
          >
            <Grid3x3 size={18} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent'
            }`}
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {/* Folders Grid */}
      <div>
        <h2 className="text-lg font-medium mb-4">Folders</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {folders.map((folder) => (
            <div
              key={folder.id}
              className="metallic-glass border border-border rounded-xl p-4 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <Folder size={28} className="text-primary" />
                </div>
                <div className="font-medium text-sm mb-1">{folder.name}</div>
                <div className="text-xs text-muted-foreground">{folder.count} files</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PDFs List */}
      <div>
        <h2 className="text-lg font-medium mb-4">Recent PDFs</h2>
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-accent/50 border-b border-border">
                <tr>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Title</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Composer</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Folder</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Part</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Upload Date</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Size</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Tags</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pdfs.map((pdf) => (
                  <tr key={pdf.id} className="border-b border-border hover:bg-accent/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <FileText size={20} className="text-primary" />
                        </div>
                        <div className="font-medium">{pdf.title}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{pdf.composer}</td>
                    <td className="px-6 py-4 text-sm">{pdf.folder}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-accent border border-border rounded-md text-xs font-medium">
                        {pdf.part}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{pdf.uploadDate}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{pdf.size}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1">
                        {pdf.tags.map((tag, idx) => (
                          <span key={idx} className="px-2 py-0.5 bg-muted rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-1.5 hover:bg-accent rounded-lg transition-colors" title="Preview">
                          <Eye size={16} />
                        </button>
                        <button className="p-1.5 hover:bg-accent rounded-lg transition-colors" title="Download">
                          <Download size={16} />
                        </button>
                        <button className="p-1.5 hover:bg-accent rounded-lg transition-colors" title="More">
                          <MoreVertical size={16} />
                        </button>
                      </div>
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
