import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import GiftPackagesLanding from "./pages/GiftPackagesLanding";
import KhalidBinWalidLanding from "./pages/KhalidBinWalidLanding";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/gift-packages" replace />} />
        <Route path="/gift-packages" element={<GiftPackagesLanding />} />
        <Route path="/khalid-bin-walid" element={<KhalidBinWalidLanding />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;