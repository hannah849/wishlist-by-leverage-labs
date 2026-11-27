import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import PersonPage from "./pages/PersonPage";
import OwnerDashboard from "./pages/OwnerDashboard";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          {/* Root is the owner's dashboard (gated by localStorage organizer key). */}
          <Route path="/" element={<OwnerDashboard />} />

          {/* Shopper experience */}
          <Route path="/shop" element={<HomePage />} />
          <Route path="/shop/:slug" element={<PersonPage />} />

          {/* Legacy redirects */}
          <Route path="/organize" element={<Navigate to="/" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
