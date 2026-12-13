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
import Bookings from "../pages/candidate/Bookings";
import Requests from "../pages/interviewer/Requests";
import Interviews from "../pages/interviewer/Interviews";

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
      <Route
        path="/candidate/interviewers"
        element={
          <ProtectedRoute allowedRole="candidate">
            <Interviewers />
          </ProtectedRoute>
        }
      />

      <Route
        path="/candidate/interviewers/:id"
        element={
          <ProtectedRoute allowedRole="candidate">
            <InterviewerDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/candidate/bookings"
        element={
          <ProtectedRoute allowedRole="candidate">
            <Bookings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/interviewer/requests"
        element={
          <ProtectedRoute allowedRole="interviewer">
            <Requests />
          </ProtectedRoute>
        }
      />

      <Route
        path="/interviewer/interviews"
        element={
          <ProtectedRoute allowedRole="interviewer">
            <Interviews />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
