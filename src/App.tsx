import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import Home from './pages/Home';

// Tutor

// Student My-Tutor

const Resources = lazy(() => import('./pages/Resources'));
const ResourceDetail = lazy(() => import('./pages/ResourceDetail'));
const About = lazy(() => import('./pages/About'));
const HelpCenter = lazy(() => import('./pages/HelpCenter'));
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const StudyChat = lazy(() => import('./pages/StudyChat'));
const PastPapers = lazy(() => import('./pages/PastPapers'));
const Roadmap = lazy(() => import('./pages/Roadmap'));
const Flashcards = lazy(() => import('./pages/Flashcards'));
const MockExam = lazy(() => import('./pages/MockExam'));
const ReadinessDashboard = lazy(() => import('./pages/ReadinessDashboard'));
const StudyGroups = lazy(() => import('./pages/StudyGroups'));
const TutoringLanding = lazy(() => import('./pages/TutoringLanding'));
const SignIn = lazy(() => import('./pages/SignIn'));
const SignUp = lazy(() => import('./pages/SignUp'));
const Profile = lazy(() => import('./pages/Profile'));
const AdminShell = lazy(() => import('./pages/admin/AdminShell'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ResourceManager = lazy(() => import('./pages/admin/ResourceManager'));
const PastPaperManager = lazy(() => import('./pages/admin/PastPaperManager'));
const InternManager = lazy(() => import('./pages/admin/InternManager'));
const InternDetail = lazy(() => import('./pages/admin/InternDetail'));
const ActivityFeed = lazy(() => import('./pages/admin/ActivityFeed'));
const InternShell = lazy(() => import('./pages/intern/InternShell'));
const InternDashboard = lazy(() => import('./pages/intern/InternDashboard'));
const TutorRegister = lazy(() => import('./pages/TutorRegister'));
const TutorShell = lazy(() => import('./pages/tutor/TutorShell'));
const TutorDashboard = lazy(() => import('./pages/tutor/TutorDashboard'));
const TutorStudents = lazy(() => import('./pages/tutor/TutorStudents'));
const TutorCourses = lazy(() => import('./pages/tutor/TutorCourses'));
const TutorVideos = lazy(() => import('./pages/tutor/TutorVideos'));
const TutorClasses = lazy(() => import('./pages/tutor/TutorClasses'));
const TutorPayments = lazy(() => import('./pages/tutor/TutorPayments'));
const TutorAnnouncements = lazy(() => import('./pages/tutor/TutorAnnouncements'));
const MyTutor = lazy(() => import('./pages/student/MyTutor'));
const MyTutorCourses = lazy(() => import('./pages/student/MyTutorCourses'));
const MyTutorClasses = lazy(() => import('./pages/student/MyTutorClasses'));
const MyTutorPayment = lazy(() => import('./pages/student/MyTutorPayment'));
const MyTutorAnnouncements = lazy(() => import('./pages/student/MyTutorAnnouncements'));

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* ── Public (with Layout) ────────────────────────────────────────── */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/resources" element={<Layout><Resources /></Layout>} />
        <Route path="/resources/:id" element={<Layout><ResourceDetail /></Layout>} />

        {/* Info */}
        <Route path="/about"   element={<Layout><About /></Layout>} />
        <Route path="/help"    element={<Layout><HelpCenter /></Layout>} />
        <Route path="/terms"   element={<Layout><Terms /></Layout>} />
        <Route path="/privacy" element={<Layout><Privacy /></Layout>} />

        {/* v2 Features */}
        <Route path="/chat"      element={<Layout><StudyChat /></Layout>} />
        <Route path="/past-papers" element={<Layout><PastPapers /></Layout>} />
        <Route path="/roadmap"   element={<Layout><Roadmap /></Layout>} />
        <Route path="/flashcards" element={<Layout><Flashcards /></Layout>} />
        <Route path="/mock-exam" element={<Layout><MockExam /></Layout>} />
        <Route path="/readiness" element={<Layout><ReadinessDashboard /></Layout>} />
        <Route path="/groups"    element={<Layout><StudyGroups /></Layout>} />
        <Route path="/tutoring"  element={<Layout><TutoringLanding /></Layout>} />
        {/* ── Auth ──────────────────────────────────────────────────────── */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/tutor-register" element={<TutorRegister />} />
        
        {/* ── Profile (Universal) ───────────────────────────────────────── */}
        <Route path="/profile" element={<ProtectedRoute><Layout><Profile /></Layout></ProtectedRoute>} />
        
        {/* ── Student Payment ────────────────────────────────────────────── */}
        <Route path="/student/payment/:courseId" element={<Navigate to="/my-tutor/payment" replace />} />

        {/* ── Intern Portal ── */}
        <Route
          path="/intern"
          element={
            <ProtectedRoute>
              <InternShell />
            </ProtectedRoute>
          }
        >
          <Route index element={<InternDashboard />} />
          <Route path="resources" element={<ResourceManager />} />
          <Route path="past-papers" element={<PastPaperManager />} />
        </Route>

        {/* ── Admin Panel ── */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requireAdmin>
              <AdminShell />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="resources" element={<ResourceManager />} />
          <Route path="past-papers" element={<PastPaperManager />} />
          <Route path="interns" element={<InternManager />} />
          <Route path="interns/:id" element={<InternDetail />} />
          <Route path="activity" element={<ActivityFeed />} />
        </Route>

        {/* ── Tutor Panel ── */}
        <Route
          path="/tutor"
          element={
            <ProtectedRoute requireTutor>
              <TutorShell />
            </ProtectedRoute>
          }
        >
          <Route index element={<TutorDashboard />} />
          <Route path="students" element={<TutorStudents />} />
          <Route path="courses" element={<TutorCourses />} />
          <Route path="videos" element={<TutorVideos />} />
          <Route path="classes" element={<TutorClasses />} />
          <Route path="payments" element={<TutorPayments />} />
          <Route path="announcements" element={<TutorAnnouncements />} />
        </Route>

        {/* ── Student: My Tutor ── */}
        <Route path="/my-tutor" element={<Layout><MyTutor /></Layout>} />
        <Route path="/my-tutor/courses" element={<Layout><MyTutorCourses /></Layout>} />
        <Route path="/my-tutor/classes" element={<Layout><MyTutorClasses /></Layout>} />
        <Route path="/my-tutor/payment" element={<Layout><MyTutorPayment /></Layout>} />
        <Route path="/my-tutor/announcements" element={<Layout><MyTutorAnnouncements /></Layout>} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}


export default function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <Suspense fallback={<div className="min-h-screen" style={{ backgroundColor: 'var(--notoo-background)' }} />}>
        <AnimatedRoutes />
      </Suspense>
    </Router>
  );
}
