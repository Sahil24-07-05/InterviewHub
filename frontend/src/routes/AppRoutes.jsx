import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import Interviewers from "../pages/Interviewers";
import Bookings from "../pages/Bookings";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/interviewers" element={<Interviewers />} />
      <Route path="/bookings" element={<Bookings />} />
    </Routes>
  );
}

export default AppRoutes;
