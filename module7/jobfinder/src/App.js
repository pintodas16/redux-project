import React from "react";

import "./assets/styles/style.css";
import HomePage from "./pages/Home";
import HeaderLogo from "./components/ui/HeaderLogo";
import AddJobPage from "./pages/AddJob";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EditJobPage from "./pages/EditJob";

function App() {
  return (
    <Router>
      <HeaderLogo />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/jobs/:type" element={<HomePage />} />
        <Route path="/addJob" element={<AddJobPage />} />
        <Route path="/editJob" element={<EditJobPage />} />
      </Routes>
    </Router>
  );
}

export default App;
