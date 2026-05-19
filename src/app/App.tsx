import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Members from './pages/Members';
import Attendance from './pages/Attendance';
import MusicPDFs from './pages/MusicPDFs';
import Downloads from './pages/Downloads';
import Workspace from './pages/Workspace';
import Instruments from './pages/Instruments';
import Inventory from './pages/Inventory';
import Assets from './pages/Assets';
import Inspections from './pages/Inspections';
import Settings from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/members" element={<Members />} />
          <Route path="/music" element={<MusicPDFs />} />
          <Route path="/downloads" element={<Downloads />} />
          <Route path="/workspace" element={<Workspace />} />
          <Route path="/instruments" element={<Instruments />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/inspections" element={<Inspections />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}