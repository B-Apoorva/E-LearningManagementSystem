//Navigation
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";

import StudentDashboard from "../pages/student/StudentDashboard";

import MentorDashboard from "../pages/mentor/MentorDashboard";
import ModuleLessons from "../pages/mentor/ModuleLessons";
import StudentProgress from "../pages/mentor/StudentProgress";
import MentorStudentView from "../pages/mentor/MentorStudentView";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminMentorStudents from "../pages/admin/AdminMentorStudents";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      {/*enables Url changes without page reload*/}
      <Routes>
        {/* Anyone can access , no token is needed */}

        {/* User LOGIN */}
        <Route path="/" element={<Login />} />

        {/* Student Dashboard Path*/}

        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentDashboard />
            </ProtectedRoute> /* Wrapper component, checks if user is loggedIn and has correct role before rendering*/
          }
        />

        {/*Mentor Dasboard Path */}

        <Route
          path="/mentor"
          element={
            <ProtectedRoute allowedRole="mentor">
              <MentorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mentor/module/:id"
          element={
            <ProtectedRoute allowedRole="mentor">
              <ModuleLessons />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mentor/student-view/:id"
          element={
            <ProtectedRoute allowedRole={["mentor", "admin"]}>
              <MentorStudentView />
            </ProtectedRoute>
          }
        />

        {/*Admin Dashboard path */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/mentor/:mentorId/students"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminMentorStudents />
            </ProtectedRoute>
          }
        />

        {/* Share Student view for admin and mentor*/}

        {/* <Route
          path="/mentor/student-view/:id"
          element={
            <ProtectedRoute allowedRole={["mentor", "admin"]}>
              <MentorStudentView />
            </ProtectedRoute>
          }
        /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
