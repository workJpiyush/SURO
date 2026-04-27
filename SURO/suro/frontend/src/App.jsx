import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Transport from "./pages/Transport";
import Food from "./pages/Food";
import Waste from "./pages/Waste";
import Energy from "./pages/Energy";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transport" element={<Transport />} />
            <Route path="/food" element={<Food />} />
            <Route path="/waste" element={<Waste />} />
            <Route path="/energy" element={<Energy />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
