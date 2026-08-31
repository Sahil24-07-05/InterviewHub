import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import CandidateDashboard from "../pages/candidate/CandidateDashboard";
import InterviewerDashboard from "../pages/interviewer/InterviewerDashboard";
import ProtectedRoute from "../routes/ProtectedRoute";
import PublicRoute from "../routes/PublicRoute";
import CandidateProfile from "../pages/candidate/Profile";
import InterviewerProfile from "../pages/interviewer/Profile";
import InterviewerDetails from "../pages/candidate/InterviewerDetails";
import Interviewers from "../pages/candidate/Interviewers";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicRoute>
            <Signup />
          </PublicRoute>
        }
      />
      <Route
        path="/candidate/dashboard"
        element={
          <ProtectedRoute allowedRole="candidate">
            <CandidateDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/interviewer/dashboard"
        element={
          <ProtectedRoute allowedRole="interviewer">
            <InterviewerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/candidateprofile"
        element={
          <ProtectedRoute allowedRole="candidate">
            <CandidateProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/interviewerprofile"
        element={
          <ProtectedRoute allowedRole="interviewer">
            <InterviewerProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/interviewerprofile"
        element={
          <ProtectedRoute allowedRole="interviewer">
            <InterviewerProfile />
          </ProtectedRoute>
        }
      />
      <Route path="interviewersdetails" element={<InterviewerDetails />} />
      <Route path="interviewers" element={<Interviewers />} />
    </Routes>
  );
}

export default AppRoutes;
