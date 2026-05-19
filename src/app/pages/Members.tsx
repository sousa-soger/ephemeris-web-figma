import { useState } from 'react';
import { Search, Filter, Plus, MoreVertical, Mail, Phone } from 'lucide-react';

const sections = ['All', 'Brass', 'Woodwind', 'Strings', 'Percussion', 'Vocal', 'Sound Crew', 'Administration'];

const membersData = [
  {
    id: 1,
    name: 'Sarah Chen',
    section: 'Woodwind',
    primaryInstrument: 'Clarinet',
    secondaryInstruments: 'Saxophone',
    role: 'Section Leader',
    phone: '+1 555-0123',
    email: 'sarah.chen@band.org',
    status: 'Active',
    attendanceRate: 94,
    assignedAssets: 3,
  },
  {
    id: 2,
    name: 'Michael Ross',
    section: 'Brass',
    primaryInstrument: 'Trombone',
    secondaryInstruments: 'Trumpet',
    role: 'Member',
    phone: '+1 555-0124',
    email: 'michael.ross@band.org',
    status: 'Active',
    attendanceRate: 88,
    assignedAssets: 4,
  },
  {
    id: 3,
    name: 'Emily Watson',
    section: 'Strings',
    primaryInstrument: 'Cello',
    secondaryInstruments: '-',
    role: 'Principal',
    phone: '+1 555-0125',
    email: 'emily.watson@band.org',
    status: 'Active',
    attendanceRate: 96,
    assignedAssets: 2,
  },
  {
    id: 4,
    name: 'David Park',
    section: 'Percussion',
    primaryInstrument: 'Drums',
    secondaryInstruments: 'Marimba, Xylophone',
    role: 'Member',
    phone: '+1 555-0126',
    email: 'david.park@band.org',
    status: 'Active',
    attendanceRate: 92,
    assignedAssets: 5,
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    section: 'Brass',
    primaryInstrument: 'French Horn',
    secondaryInstruments: '-',
    role: 'Member',
    phone: '+1 555-0127',
    email: 'lisa.anderson@band.org',
    status: 'Active',
    attendanceRate: 90,
    assignedAssets: 3,
  },
  {
    id: 6,
    name: 'James Wilson',
    section: 'Woodwind',
    primaryInstrument: 'Flute',
    secondaryInstruments: 'Piccolo',
    role: 'Section Leader',
    phone: '+1 555-0128',
    email: 'james.wilson@band.org',
    status: 'Active',
    attendanceRate: 98,
    assignedAssets: 2,
  },
];

export default function Members() {
  const [selectedSection, setSelectedSection] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMembers = membersData.filter((member) => {
    const matchesSection = selectedSection === 'All' || member.section === selectedSection;
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.primaryInstrument.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSection && matchesSearch;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium mb-2">Members</h1>
          <p className="text-muted-foreground">Manage band members and their information</p>
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2">
          <Plus size={18} />
          Add Member
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-4 items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input
            type="text"
            placeholder="Search members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl focus:border-ring focus:outline-none transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {sections.map((section) => (
            <button
              key={section}
              onClick={() => setSelectedSection(section)}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                selectedSection === section
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-foreground hover:bg-accent'
              }`}
            >
              {section}
            </button>
          ))}
        </div>
      </div>

      {/* Members Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-accent/50 border-b border-border">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Member Name</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Section</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Primary Instrument</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Secondary</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Role</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Contact</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Attendance</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Assets</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground"></th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id} className="border-b border-border hover:bg-accent/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                        {member.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-medium">{member.name}</div>
                        <div className="text-sm text-muted-foreground">{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{member.section}</td>
                  <td className="px-6 py-4 text-sm font-medium">{member.primaryInstrument}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{member.secondaryInstruments}</td>
                  <td className="px-6 py-4 text-sm">{member.role}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-1.5 hover:bg-accent rounded-lg transition-colors">
                        <Mail size={16} className="text-muted-foreground" />
                      </button>
                      <button className="p-1.5 hover:bg-accent rounded-lg transition-colors">
                        <Phone size={16} className="text-muted-foreground" />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-green-500/10 text-green-600 border border-green-500/20 rounded-md text-xs">
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 max-w-[80px] h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${member.attendanceRate}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">{member.attendanceRate}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">{member.assignedAssets}</td>
                  <td className="px-6 py-4">
                    <button className="p-2 hover:bg-accent rounded-lg transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="text-2xl font-medium mb-1">{filteredMembers.length}</div>
          <div className="text-sm text-muted-foreground">Total Members</div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="text-2xl font-medium mb-1">
            {Math.round(filteredMembers.reduce((acc, m) => acc + m.attendanceRate, 0) / filteredMembers.length)}%
          </div>
          <div className="text-sm text-muted-foreground">Avg Attendance</div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="text-2xl font-medium mb-1">
            {filteredMembers.reduce((acc, m) => acc + m.assignedAssets, 0)}
          </div>
          <div className="text-sm text-muted-foreground">Total Assets</div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="text-2xl font-medium mb-1">4</div>
          <div className="text-sm text-muted-foreground">Sections</div>
        </div>
      </div>
    </div>
  );
}
