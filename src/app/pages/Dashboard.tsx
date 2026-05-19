import { Users, FileMusic, Package, ClipboardCheck, TrendingUp, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const summaryData = [
  { label: 'Active Members', value: '48', icon: Users, change: '+3 this month' },
  { label: 'Music PDF Folders', value: '24', icon: FileMusic, change: '156 total files' },
  { label: 'Assigned Instruments', value: '42', icon: Package, change: '6 available' },
  { label: 'Pending Inspections', value: '8', icon: ClipboardCheck, change: 'Due this week' },
];

const attendanceData = [
  { month: 'Jan', rate: 92 },
  { month: 'Feb', rate: 88 },
  { month: 'Mar', rate: 94 },
  { month: 'Apr', rate: 91 },
  { month: 'May', rate: 95 },
];

const recentActivity = [
  { action: 'New member joined', detail: 'Sarah Chen - Clarinet', time: '2 hours ago' },
  { action: 'PDF uploaded', detail: 'Beethoven Symphony No. 5', time: '5 hours ago' },
  { action: 'Instrument assigned', detail: 'Trombone 007 → Michael Ross', time: '1 day ago' },
  { action: 'Inspection completed', detail: 'French Horn 003', time: '1 day ago' },
];

const lowStockItems = [
  { item: 'Clarinet Reeds (2.5)', quantity: 4, minimum: 20, status: 'critical' },
  { item: 'Valve Oil', quantity: 8, minimum: 15, status: 'low' },
  { item: 'Drum Sticks (5A)', quantity: 12, minimum: 30, status: 'low' },
];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-medium mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Overview of band operations and activity</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryData.map((item, index) => (
          <div key={index} className="metallic-glass border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="p-2.5 bg-primary/10 rounded-lg">
                <item.icon size={20} className="text-primary" />
              </div>
              <TrendingUp size={16} className="text-green-600" />
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground text-sm">{item.label}</p>
              <p className="text-3xl font-medium">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.change}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Chart */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-lg font-medium mb-4">Attendance Trend</h2>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
              <Line type="monotone" dataKey="rate" stroke="var(--primary)" strokeWidth={2} dot={{ fill: 'var(--primary)' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle size={20} className="text-amber-500" />
            <h2 className="text-lg font-medium">Low Stock Items</h2>
          </div>
          <div className="space-y-3">
            {lowStockItems.map((item, index) => (
              <div key={index} className="p-3 bg-accent/50 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{item.item}</span>
                  <span
                    className={`text-xs px-2 py-1 rounded-md ${
                      item.status === 'critical'
                        ? 'bg-red-500/10 text-red-600 border border-red-500/20'
                        : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                    }`}
                  >
                    {item.status === 'critical' ? 'Critical' : 'Low'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.status === 'critical' ? 'bg-red-500' : 'bg-amber-500'}`}
                      style={{ width: `${(item.quantity / item.minimum) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {item.quantity}/{item.minimum}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity and Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-lg font-medium mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex gap-4 items-start">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">{activity.detail}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Rehearsal */}
        <div className="metallic-glass border border-border rounded-xl p-6">
          <h2 className="text-lg font-medium mb-4">Upcoming Rehearsal</h2>
          <div className="space-y-4">
            <div className="p-4 bg-card/50 rounded-lg border border-border">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-medium">Spring Concert Preparation</h3>
                  <p className="text-sm text-muted-foreground">Full Band Rehearsal</p>
                </div>
                <span className="px-3 py-1 bg-green-500/10 text-green-600 border border-green-500/20 rounded-md text-xs">
                  Confirmed
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span className="font-medium">May 22, 2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time</span>
                  <span className="font-medium">7:00 PM - 9:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location</span>
                  <span className="font-medium">Concert Hall A</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expected</span>
                  <span className="font-medium">48 members</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
