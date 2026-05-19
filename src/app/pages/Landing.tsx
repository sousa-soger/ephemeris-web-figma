import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, LayoutDashboard, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

export default function Landing() {
  const navigate = useNavigate();
  const [previewMode, setPreviewMode] = useState<'light' | 'dark'>('light');

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl"
        >
          {/* Logo */}
          <div className="mb-8">
            <div className="text-8xl font-light mb-4 metallic-glass inline-block px-8 py-4 rounded-2xl">
              φ
            </div>
          </div>

          {/* Title */}
          <h1 className="mb-4 text-5xl font-medium">Ephemeris</h1>

          {/* Tagline */}
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            A structured workspace for band attendance, music sheets, instruments, and inventory.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center mb-20">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2 font-medium"
            >
              Login
              <ArrowRight size={20} />
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-8 py-3 bg-card border border-border text-card-foreground rounded-xl hover:bg-accent transition-colors font-medium"
            >
              Join Organization
            </button>
          </div>

          {/* UI Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Mode Toggle */}
            <div className="absolute top-4 right-4 z-10">
              <div className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-1 flex gap-1">
                <button
                  onClick={() => setPreviewMode('light')}
                  className={`p-2 rounded-md transition-colors ${
                    previewMode === 'light' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
                  }`}
                >
                  <Sun size={18} />
                </button>
                <button
                  onClick={() => setPreviewMode('dark')}
                  className={`p-2 rounded-md transition-colors ${
                    previewMode === 'dark' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
                  }`}
                >
                  <Moon size={18} />
                </button>
              </div>
            </div>

            {/* Dashboard Preview */}
            <div
              className={`${
                previewMode === 'dark' ? 'dark' : ''
              } metallic-glass border border-border rounded-2xl overflow-hidden shadow-2xl max-w-5xl mx-auto`}
            >
              <div className="bg-background text-foreground p-8">
                {/* Mini Topbar */}
                <div className="h-12 bg-card border border-border rounded-lg mb-6 flex items-center px-4 gap-3">
                  <div className="text-xl">φ</div>
                  <div className="flex-1 h-8 bg-accent rounded-md"></div>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 bg-accent rounded-md"></div>
                    <div className="w-8 h-8 bg-accent rounded-md"></div>
                    <div className="w-8 h-8 bg-primary rounded-md"></div>
                  </div>
                </div>

                {/* Mini Dashboard Cards */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="metallic-glass border border-border rounded-xl p-4">
                      <div className="h-3 bg-muted rounded w-20 mb-2"></div>
                      <div className="h-6 bg-foreground/10 rounded w-12"></div>
                    </div>
                  ))}
                </div>

                {/* Mini Table */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <div className="h-4 bg-muted rounded w-32 mb-4"></div>
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex gap-3">
                        <div className="h-3 bg-accent rounded flex-1"></div>
                        <div className="h-3 bg-accent rounded w-24"></div>
                        <div className="h-3 bg-accent rounded w-16"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-muted-foreground border-t border-border">
        <p className="text-sm">Ephemeris © 2026 · Professional band management system</p>
      </footer>
    </div>
  );
}
