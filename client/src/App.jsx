import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import AppLayout from './components/AppLayout';

// Auth
import Welcome from './pages/auth/Welcome';
import SignUp from './pages/auth/SignUp';
import Login from './pages/auth/Login';
import ForgotPassword from './pages/auth/ForgotPassword';

// Onboarding
import LifeAreas from './pages/onboarding/LifeAreas';
import HabitSetup from './pages/onboarding/HabitSetup';
import GoalSetup from './pages/onboarding/GoalSetup';
import DashboardIntro from './pages/onboarding/DashboardIntro';

// App Pages
import Dashboard from './pages/dashboard/Dashboard';
import HabitList from './pages/habits/HabitList';
import CreateHabit from './pages/habits/CreateHabit';
import HabitDetails from './pages/habits/HabitDetails';
import HabitAnalytics from './pages/habits/HabitAnalytics';
import DailyPlanner from './pages/planner/DailyPlanner';
import CreateTask from './pages/planner/CreateTask';
import FocusMode from './pages/planner/FocusMode';
import GoalsOverview from './pages/goals/GoalsOverview';
import CreateGoal from './pages/goals/CreateGoal';
import GoalDetails from './pages/goals/GoalDetails';
import TrackersHome from './pages/trackers/TrackersHome';
import FitnessTracker from './pages/trackers/FitnessTracker';
import ProgrammingTracker from './pages/trackers/ProgrammingTracker';
import AICoachChat from './pages/ai-coach/AICoachChat';
import Community from './pages/community/Community';
import Profile from './pages/profile/Profile';
import SettingsPage from './pages/profile/Settings';
import DeveloperInfo from './pages/profile/DeveloperInfo';

function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();
  if (loading) return <div className="min-h-dvh bg-bg-dark flex items-center justify-center"><div className="animate-pulse text-primary text-xl font-bold">KAIROX</div></div>;
  return token ? children : <Navigate to="/login" replace />;
}

function PublicRoute({ children }) {
  const { token, loading } = useAuth();
  if (loading) return null;
  return token ? <Navigate to="/app/dashboard" replace /> : children;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<PublicRoute><Welcome /></PublicRoute>} />
      <Route path="/signup" element={<PublicRoute><SignUp /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Onboarding */}
      <Route path="/onboarding/areas" element={<ProtectedRoute><LifeAreas /></ProtectedRoute>} />
      <Route path="/onboarding/habits" element={<ProtectedRoute><HabitSetup /></ProtectedRoute>} />
      <Route path="/onboarding/goals" element={<ProtectedRoute><GoalSetup /></ProtectedRoute>} />
      <Route path="/onboarding/intro" element={<ProtectedRoute><DashboardIntro /></ProtectedRoute>} />

      {/* App (with bottom nav) */}
      <Route path="/app" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="habits" element={<HabitList />} />
        <Route path="habits/new" element={<CreateHabit />} />
        <Route path="habits/analytics" element={<HabitAnalytics />} />
        <Route path="habits/:id" element={<HabitDetails />} />
        <Route path="planner" element={<DailyPlanner />} />
        <Route path="planner/new" element={<CreateTask />} />
        <Route path="planner/focus" element={<FocusMode />} />
        <Route path="goals" element={<GoalsOverview />} />
        <Route path="goals/new" element={<CreateGoal />} />
        <Route path="goals/:id" element={<GoalDetails />} />
        <Route path="trackers" element={<TrackersHome />} />
        <Route path="trackers/fitness" element={<FitnessTracker />} />
        <Route path="trackers/programming" element={<ProgrammingTracker />} />
        <Route path="ai-coach" element={<AICoachChat />} />
        <Route path="community" element={<Community />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="developer-info" element={<DeveloperInfo />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
