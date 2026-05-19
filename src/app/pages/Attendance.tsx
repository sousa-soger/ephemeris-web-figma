import { useState } from 'react';
import { Calendar, Plus, Search, Download, CheckCircle, XCircle, Clock, MinusCircle } from 'lucide-react';

const attendanceData = [
  { id: 1, name: 'Sarah Chen', section: 'Woodwind', instrument: 'Clarinet', status: 'present', time: '19:00', remarks: '' },
  { id: 2, name: 'Michael Ross', section: 'Brass', instrument: 'Trombone', status: 'present', time: '18:58', remarks: '' },
  { id: 3, name: 'Emily Watson', section: 'Strings', instrument: 'Cello', status: 'late', time: '19:15', remarks: 'Traffic' },
  { id: 4, name: 'David Park', section: 'Percussion', instrument: 'Drums', status: 'present', time: '18:55', remarks: '' },
  { id: 5, name: 'Lisa Anderson', section: 'Brass', instrument: 'French Horn', status: 'excused', time: '-', remarks: 'Medical appointment' },
  { id: 6, name: 'James Wilson', section: 'Woodwind', instrument: 'Flute', status: 'present', time: '19:02', remarks: '' },
  { id: 7, name: 'Anna Martinez', section: 'Strings', instrument: 'Violin', status: 'absent', time: '-', remarks: '' },
  { id: 8, name: 'Tom Bradley', section: 'Brass', instrument: 'Trumpet', status: 'present', time: '19:01', remarks: '' },
];

const statusConfig = {
  present: { label: 'Present', icon: CheckCircle, color: 'green' },
  late: { label: 'Late', icon: Clock, color: 'amber' },
  absent: { label: 'Absent', icon: XCircle, color: 'red' },
  excused: { label: 'Excused', icon: MinusCircle, color: 'gray' },
};

export default function Attendance() {
  const [selectedDate, setSelectedDate] = useState('2026-05-19');
  const [searchTerm, setSearchTerm] = useState('');

  const stats = {
    present: attendanceData.filter((a) => a.status === 'present').length,
    late: attendanceData.filter((a) => a.status === 'late').length,
    absent: attendanceData.filter((a) => a.status === 'absent').length,
    excused: attendanceData.filter((a) => a.status === 'excused').length,
    total: attendanceData.length,
  };

  const attendanceRate = Math.round(((stats.present + stats.late) / stats.total) * 100);

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium mb-2">Attendance</h1>
          <p className="text-muted-foreground">Track and manage rehearsal attendance</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-card border border-border text-foreground rounded-xl hover:bg-accent transition-colors flex items-center gap-2">
            <Download size={18} />
            Export
          </button>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2">
            <Plus size={18} />
            New Session
          </button>
        </div>
      </div>

      {/* Session Info & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Session Details */}
        <div className="lg:col-span-2 metallic-glass border border-border rounded-xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-medium mb-1">Spring Concert Rehearsal</h2>
              <p className="text-sm text-muted-foreground">Full Band · Concert Hall A</p>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar size={18} />
              <span className="text-sm">{selectedDate}</span>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-medium text-green-600">{stats.present}</div>
              <div className="text-xs text-muted-foreground mt-1">Present</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-medium text-amber-600">{stats.late}</div>
              <div className="text-xs text-muted-foreground mt-1">Late</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-medium text-red-600">{stats.absent}</div>
              <div className="text-xs text-muted-foreground mt-1">Absent</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-medium text-gray-500">{stats.excused}</div>
              <div className="text-xs text-muted-foreground mt-1">Excused</div>
            </div>
          </div>
        </div>

        {/* Attendance Rate */}
        <div className="bg-card border border-border rounded-xl p-6 flex flex-col items-center justify-center">
          <div className="relative w-32 h-32 mb-3">
            <svg className="w-full h-full -rotate-90">
              <circle cx="64" cy="64" r="56" stroke="var(--muted)" strokeWidth="8" fill="none" />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="var(--primary)"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${(attendanceRate / 100) * 351.86} 351.86`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-medium">{attendanceRate}%</span>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">Attendance Rate</div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4">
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
        <button className="px-4 py-2.5 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity">
          Mark All Present
        </button>
      </div>

      {/* Attendance Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-accent/50 border-b border-border">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Member Name</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Section</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Instrument</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Time Marked</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Remarks</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((member) => {
                const config = statusConfig[member.status as keyof typeof statusConfig];
                const Icon = config.icon;
                return (
                  <tr key={member.id} className="border-b border-border hover:bg-accent/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-medium">
                          {member.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div className="font-medium">{member.name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">{member.section}</td>
                    <td className="px-6 py-4 text-sm">{member.instrument}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <select
                          value={member.status}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border appearance-none cursor-pointer ${
                            config.color === 'green'
                              ? 'bg-green-500/10 text-green-600 border-green-500/20'
                              : config.color === 'amber'
                              ? 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                              : config.color === 'red'
                              ? 'bg-red-500/10 text-red-600 border-red-500/20'
                              : 'bg-gray-500/10 text-gray-600 border-gray-500/20'
                          }`}
                        >
                          <option value="present">Present</option>
                          <option value="late">Late</option>
                          <option value="absent">Absent</option>
                          <option value="excused">Excused</option>
                        </select>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">{member.time}</td>
                    <td className="px-6 py-4">
                      <input
                        type="text"
                        value={member.remarks}
                        placeholder="Add remarks..."
                        className="px-3 py-1.5 bg-accent border border-border rounded-lg text-sm focus:border-ring focus:outline-none w-full max-w-[200px]"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-sm text-primary hover:underline">Edit</button>
                    </td>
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
