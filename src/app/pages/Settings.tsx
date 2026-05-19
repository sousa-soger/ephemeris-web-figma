import { useState } from 'react';
import { Sun, Moon, Building, Users, Package, ClipboardCheck, Save } from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('appearance');

  const tabs = [
    { id: 'appearance', label: 'Appearance', icon: Sun },
    { id: 'organization', label: 'Organization', icon: Building },
    { id: 'members', label: 'Member Roles', icon: Users },
    { id: 'instruments', label: 'Instruments', icon: Package },
    { id: 'templates', label: 'Templates', icon: ClipboardCheck },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-medium mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage system preferences and configuration</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon size={18} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="bg-card border border-border rounded-xl p-8">
        {activeTab === 'appearance' && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h2 className="text-xl font-medium mb-4">Appearance</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Customize the visual appearance of the application
              </p>
            </div>

            {/* Theme Toggle */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Theme</label>
              <div className="grid grid-cols-2 gap-4">
                {/* Light Mode Preview */}
                <div className="border-2 border-border rounded-xl overflow-hidden cursor-pointer hover:border-primary transition-colors">
                  <div className="bg-white p-4 space-y-2">
                    <div className="flex items-center gap-2 mb-2">
                      <Sun size={16} />
                      <span className="text-sm font-medium text-black">Light Mode</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                    </div>
                  </div>
                </div>

                {/* Dark Mode Preview */}
                <div className="border-2 border-primary rounded-xl overflow-hidden cursor-pointer">
                  <div className="bg-[#1a1a1a] p-4 space-y-2">
                    <div className="flex items-center gap-2 mb-2">
                      <Moon size={16} className="text-white" />
                      <span className="text-sm font-medium text-white">Dark Mode</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-3 bg-gray-700 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                      <div className="h-3 bg-gray-700 rounded w-5/6"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Behavior */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Sidebar</label>
              <div className="flex items-center justify-between p-4 bg-accent rounded-lg">
                <div>
                  <div className="text-sm font-medium">Collapse sidebar by default</div>
                  <div className="text-xs text-muted-foreground mt-1">Show sidebar in compact mode on startup</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-ring rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'organization' && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h2 className="text-xl font-medium mb-4">Organization Profile</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Update your organization's information
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Organization Name</label>
                <input
                  type="text"
                  defaultValue="City Concert Band"
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-lg focus:border-ring focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Organization Type</label>
                <select className="w-full px-4 py-2.5 bg-background border border-border rounded-lg focus:border-ring focus:outline-none transition-colors">
                  <option>Concert Band</option>
                  <option>Marching Band</option>
                  <option>School Band</option>
                  <option>Church Band</option>
                  <option>Orchestra</option>
                  <option>Ensemble</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Contact Email</label>
                <input
                  type="email"
                  defaultValue="info@cityband.org"
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-lg focus:border-ring focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Address</label>
                <textarea
                  rows={3}
                  defaultValue="123 Music Hall Ave, Suite 100&#10;Cityville, ST 12345"
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-lg focus:border-ring focus:outline-none transition-colors resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'members' && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h2 className="text-xl font-medium mb-4">Member Roles</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Define roles and permissions for band members
              </p>
            </div>

            <div className="space-y-3">
              {['Director', 'Section Leader', 'Principal', 'Member', 'Guest'].map((role) => (
                <div key={role} className="flex items-center justify-between p-4 bg-accent rounded-lg">
                  <div className="font-medium">{role}</div>
                  <button className="text-sm text-primary hover:underline">Edit Permissions</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="flex justify-end pt-6 border-t border-border mt-8">
          <button className="px-6 py-2.5 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2">
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
