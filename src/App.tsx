import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PublicLayout } from './layouts/PublicLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { HomePage } from './features/public/HomePage';
import { AboutPage } from './features/public/AboutPage';
import { AcademicWingPage } from './features/public/AcademicWingPage';
import { PoliceWingPage } from './features/public/PoliceWingPage';
import { NewsPage } from './features/public/NewsPage';
import { AdmissionPage } from './features/public/AdmissionPage';
import { LoginPage } from './auth/LoginPage';
import { StaffDashboard } from './staff/StaffDashboard';
import { CadetResultsPage } from './cadet/CadetResultsPage';
import { CadetPass } from './cadet/CadetPass';
import { ApplicantRegistrationPage } from './features/applicant/ApplicantRegistrationPage';
import { ApplicantStatusPage } from './features/applicant/ApplicantStatusPage';

export default function App() {
    return (
        <Router>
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
                    <Route path="/cadet/dashboard" element={<div>Cadet Dashboard Coming Soon</div>} />
                    <Route path="/cadet/results/academic" element={<CadetResultsPage type="ACADEMIC" />} />
                    <Route path="/cadet/results/police" element={<CadetResultsPage type="POLICE" />} />
                    <Route path="/cadet/pass" element={<CadetPass />} />
                    <Route path="/cadet/profile" element={<div>Cadet Profile Coming Soon</div>} />

                    {/* Staff Routes */}
                    <Route path="/staff/dashboard" element={<StaffDashboard />} />
                    <Route path="/staff/results" element={<div>Result Management Coming Soon</div>} />
                    <Route path="/staff/cadets" element={<div>Cadet Records Coming Soon</div>} />
                    <Route path="/staff/profile" element={<div>Staff Profile Coming Soon</div>} />

                    {/* Applicant Routes */}
                    <Route path="/applicant/status" element={<ApplicantStatusPage />} />
                    <Route path="/applicant/form" element={<div>Admission Form Coming Soon</div>} />
                    <Route path="/applicant/profile" element={<div>Applicant Profile Coming Soon</div>} />
                </Route>
            </Routes>
        </Router>
    );
}
 