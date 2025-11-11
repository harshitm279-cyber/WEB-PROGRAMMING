import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UILayout from "./components/UILayout";
import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import ShirtPage from "./pages/ShirtPage";
import Jeanspage from "./pages/Jeanspage";
import Jutapage from "./pages/Jutapage";
import Watchpage from "./pages/Watchpage";
import Tshirtpage from "./pages/Tshirtpage"
import Chappalpage from "./pages/Chappalpage"



import ShirtCollection from "./pages/ShirtCollection"
import TShirtCollection from "./pages/TShirtcollection";
import JeansCollection from "./pages/JeansCollection";
import WatchCollection from "./pages/WatchCollection";
import JutaCollection from "./pages/JutaCollection";
import ChappalCollection from "./pages/ChappalCollection";


const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public UI layout */}
        <Route path="/" element={<UILayout />}>
          <Route index element={<Home />} />
           <Route path="home" element={<Home />} />
          <Route path="shirtcollection" element={<ShirtCollection />} />
          <Route path="tshirtcollection" element={<TShirtCollection />} />
          <Route path="jeanscollection" element={<JeansCollection/>} />
          <Route path="jutacollection" element={<JutaCollection/>} />
          <Route path="watchcollection" element={<WatchCollection/>} />
          <Route path="chappalcollection" element={<ChappalCollection />} />
        
        </Route>



        {/* Admin dashboard layout */}
        <Route path="/dashboard" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="shirtpage" element={<ShirtPage />} />
          <Route path="jeanspage" element={<Jeanspage />} />
          <Route path="jutapage" element={<Jutapage />} />
          <Route path="watchpage" element={<Watchpage />} />
          <Route path="tshirtpage" element={<Tshirtpage />} />
          <Route path="chappalpage" element={<Chappalpage />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
