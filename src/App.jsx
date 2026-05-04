import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Gpu from "./pages/gpu";
import Cpu from "./pages/cpu";
import ComputerCase from "./pages/computer-case";
import HDD from "./pages/hdd";
import SSD from "./pages/ssd";
import Ram from "./pages/ram";
import Psu from "./pages/psu";
import Motherboard from "./pages/motherboard";


import Speakers from "./pages/speakers";
import Headsets from "./pages/headsets";
import Earpods from "./pages/earpods";
import Controller from "./pages/controller";
import SmartWatch from "./pages/smartwatch";
import Adapter from "./pages/adapter";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gpu" element={<Gpu />} />
        <Route path="/cpu" element={<Cpu />}/>
        <Route path="/case" element={<ComputerCase />} />
        <Route path="/hdd" element={<HDD />} />
        <Route path="/ssd" element={<SSD />} />
         <Route path="/ram" element={<Ram />} />
        <Route path="/psu" element={<Psu />} />
        <Route path="/motherboard" element={<Motherboard />} />

        <Route path="/speakers" element={<Speakers />} />
        <Route path="/headsets" element={<Headsets />} />
        <Route path="/earpods" element={<Earpods />} />
        <Route path="/controller" element={<Controller />} />
        <Route path="/smartwatch" element={<SmartWatch />} />
        <Route path="/adapter" element={<Adapter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;