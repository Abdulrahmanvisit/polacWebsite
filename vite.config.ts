import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['lucide-react', 'motion'],
          // Feature chunks
          'auth': ['./src/auth/LoginPage'],
          'cadet': ['./src/cadet/CadetDashboard', './src/cadet/CadetResultsPage', './src/cadet/CadetPass', './src/cadet/cadetProfile'],
          'staff': ['./src/staff/StaffDashboard', './src/staff/StaffResults', './src/staff/StaffCadets', './src/staff/StaffProfile'],
          'applicant': ['./src/features/applicant/ApplicantRegistrationPage', './src/features/applicant/ApplicantStatusPage', './src/features/applicant/ApplicantForm', './src/features/applicant/ApplicantProfile'],
          'public': ['./src/features/public/HomePage', './src/features/public/AboutPage', './src/features/public/AcademicWingPage', './src/features/public/PoliceWingPage', './src/features/public/NewsPage', './src/features/public/AdmissionPage'],
          'layouts': ['./src/layouts/PublicLayout', './src/layouts/DashboardLayout'],
          'components': ['./src/components/ProtectedRoute', './src/components/AnnouncementBar', './src/components/BackToTop', './src/components/Footer', './src/components/Navbar', './src/components/ScrollToTop'],
          'lib': ['./src/lib/api', './src/lib/utils'],
          'store': ['./src/store/useAuthStore'],
          'types': ['./src/types/index']
        }
      }
    },
    chunkSizeWarningLimit: 1000, // Increase warning limit to 1000kb
  },
})
