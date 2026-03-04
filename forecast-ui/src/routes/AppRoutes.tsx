import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "../pages/Home"
import Forecast from "../pages/Forecast"

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/forecast" element={<Forecast />} />
      </Routes>
    </BrowserRouter>
  )
}
