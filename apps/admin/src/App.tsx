import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";

import { AdminLayout } from "./components/AdminLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { DriverDetailPage } from "./pages/DriverDetailPage";
import { DriversPage } from "./pages/DriversPage";
import { RiderDetailPage } from "./pages/RiderDetailPage";
import { RidersPage } from "./pages/RidersPage";
import { SettingsPage } from "./pages/SettingsPage";
import { SupportChatPage } from "./pages/SupportChatPage";
import { TripDetailPage } from "./pages/TripDetailPage";
import { TripsPage } from "./pages/TripsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="drivers" element={<DriversPage />} />
          <Route path="drivers/:id" element={<DriverDetailPage />} />
          <Route path="riders" element={<RidersPage />} />
          <Route path="riders/:id" element={<RiderDetailPage />} />
          <Route path="trips" element={<TripsPage />} />
          <Route path="trips/:id" element={<TripDetailPage />} />
          <Route path="support-inbox" element={<Navigate to="/support-chat" replace />} />
          <Route path="support-chat" element={<SupportChatPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
