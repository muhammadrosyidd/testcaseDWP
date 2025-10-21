import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthPage from "./components/pages/Login";
import Index from "./components/pages/index";
import PaketData from "./components/pages/listPaket";
import Layout from "./components/layout/layout";
import Transaksi from "./components/pages/transaksi";
import Riwayat from "./components/pages/Riwayat";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthPage />} />

        <Route path="/" element={<Layout />}>
          <Route path="index" element={<Index />} />
          <Route path="paket-data" element={<PaketData />} />
          <Route path="transaksi" element={<Transaksi />} />
          <Route path="riwayat" element={<Riwayat />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}