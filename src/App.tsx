import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PublicLayout } from './layouts/PublicLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Suspense, lazy } from 'react';

// Lazy load components for code splitting
const HomePage = lazy(() => import('./features/public/HomePage').then(module => ({ default: module.HomePage })));
const AboutPage = lazy(() => import('./features/public/AboutPage').then(module => ({ default: module.AboutPage })));
const AcademicWingPage = lazy(() => import('./features/public/AcademicWingPage').then(module => ({ default: module.AcademicWingPage })));
const PoliceWingPage = lazy(() => import('./features/public/PoliceWingPage').then(module => ({ default: module.PoliceWingPage })));
const NewsPage = lazy(() => import('./features/public/NewsPage').then(module => ({ default: module.NewsPage })));
const AdmissionPage = lazy(() => import('./features/public/AdmissionPage').then(module => ({ default: module.AdmissionPage })));
const LoginPage = lazy(() => import('./auth/LoginPage').then(module => ({ default: module.LoginPage })));
const StaffDashboard = lazy(() => import('./staff/StaffDashboard').then(module => ({ default: module.StaffDashboard })));
const CadetDashboard = lazy(() => import('./cadet/CadetDashboard').then(module => ({ default: module.CadetDashboard })));
const CadetResultsPage = lazy(() => import('./cadet/CadetResultsPage').then(module => ({ default: module.CadetResultsPage })));
const CadetPass = lazy(() => import('./cadet/CadetPass').then(module => ({ default: module.CadetPass })));
const CadetProfile = lazy(() => import('./cadet/cadetProfile').then(module => ({ default: module.CadetProfile })));
const StaffResults = lazy(() => import('./staff/StaffResults').then(module => ({ default: module.StaffResults })));
const StaffCadets = lazy(() => import('./staff/StaffCadets').then(module => ({ default: module.StaffCadets })));
const StaffProfile = lazy(() => import('./staff/StaffProfile').then(module => ({ default: module.StaffProfile })));
const ApplicantRegistrationPage = lazy(() => import('./features/applicant/ApplicantRegistrationPage').then(module => ({ default: module.ApplicantRegistrationPage })));
const ApplicantStatusPage = lazy(() => import('./features/applicant/ApplicantStatusPage').then(module => ({ default: module.ApplicantStatusPage })));
const ApplicantForm = lazy(() => import('./features/applicant/ApplicantForm').then(module => ({ default: module.ApplicantForm })));
const ApplicantProfile = lazy(() => import('./features/applicant/ApplicantProfile').then(module => ({ default: module.ApplicantProfile })));

// Loading component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-police-blue"></div>
  </div>
);

export default function App() {
    return (
        <Router>
            <Suspense fallback={<LoadingSpinner />}>
                <Routes>
                    {/* Public Routes */}
                    <Route element={<PublicLayout />}>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/academic" element={<AcademicWingPage />} />
                        <Route path="/police" element={<PoliceWingPage />} />
                        <Route path="/news" element={<NewsPage />} />
                        <Route path="/admissions/13th-rc" element={<AdmissionPage />} />
                        <Route path="/applicant/register" element={<ApplicantRegistrationPage />} />
                    </Route>

                    {/* Auth Routes */}
                    <Route path="/portal/login" element={<LoginPage />} />

                    {/* Protected Dashboard Routes */}
                    <Route element={
                        <ProtectedRoute>
                            <DashboardLayout />
                        </ProtectedRoute>
                    }>
                        {/* Cadet Routes */}
                        <Route path="/cadet/dashboard" element={<CadetDashboard />} />
                        <Route path="/cadet/results/academic" element={<CadetResultsPage type="ACADEMIC" />} />
                        <Route path="/cadet/results/police" element={<CadetResultsPage type="POLICE" />} />
                        <Route path="/cadet/pass" element={<CadetPass />} />
                        <Route path="/cadet/profile" element={<CadetProfile />} />

                        {/* Staff Routes */}
                        <Route path="/staff/dashboard" element={<StaffDashboard />} />
                        <Route path="/staff/results" element={<StaffResults />} />
                        <Route path="/staff/cadets" element={<StaffCadets />} />
                        <Route path="/staff/profile" element={<StaffProfile />} />

                        {/* Applicant Routes */}
                        <Route path="/applicant/status" element={<ApplicantStatusPage />} />
                        <Route path="/applicant/form" element={<ApplicantForm />} />
                        <Route path="/applicant/profile" element={<ApplicantProfile />} />
                    </Route>
                </Routes>
            </Suspense>
        </Router>
    );
}
 