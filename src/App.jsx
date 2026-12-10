import { Suspense, lazy, useEffect, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
import "./index2.css";
import DashboardNavbar from "./shared/components/Dashboard/DashboardNavbar";
import Layout from "./shared/components/Dashboard/Layout";
import StatsSection from "./features/dashboard/components/adminDashboard/statsSection";
import AiMessageGraph from "./features/dashboard/components/adminDashboard/AImessageAnalysisGraph.jsx";
import QuickActions2 from "./features/dashboard/components/QuickActions2.jsx";
import ButtonPrimary from "./shared/components/Dashboard/ButtonPrimary.jsx";
import ButtonSecondary from "./shared/components/Dashboard/ButtonSecondary.jsx";
import ButtonThird from "./shared/components/Dashboard/ButtonThird.jsx";

// Landing & Auth Pages
const HomePage = lazy(() => import("@features/landing-page/pages/HomePage"));
const AboutPage = lazy(() => import("@features/landing-page/pages/AboutPage"));
const ContactPage = lazy(() => import("@features/landing-page/pages/ContactPage"));
const Auth = lazy(() => import("@features/auth/Auth"));

// Dashboard Pages (Outlet Views)
const Dashboard = lazy(() => import("@features/dashboard/Dashboard"));
const Academic = lazy(() => import("@features/academic/Academic"));
const Communication = lazy(() => import("@features/communication/Communication"));
const Automation = lazy(() => import("@features/automation/Automation"));
const Settings = lazy(() => import("@features/settings/Settings"));
const Search = lazy(() => import("@features/search/Search"));
const Profile = lazy(() => import("@features/profile/Profile"));
const Notification = lazy(() => import("@features/notifications/Notification"));

const VALID_ROLES = ["admin", "faculty", "student"];

const RoleLayoutWrapper = ({ theme, setTheme }) => {
  const { role } = useParams();
  const normalizedRole = role?.toLowerCase();

  if (!VALID_ROLES.includes(normalizedRole)) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout
      role={normalizedRole}
      theme={theme}
      setTheme={setTheme}
    />
  );
};

const RolePageWrapper = ({ Component, extraProps = {} }) => {
  const { role } = useParams();
  const normalizedRole = VALID_ROLES.includes(role?.toLowerCase())
    ? role.toLowerCase()
    : "admin";

  return <Component role={normalizedRole} {...extraProps} />;
};

const App = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="app w-full max-w-full overflow-hidden">
      <BrowserRouter>
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center text-base text-secondary-text">
              Loading...
            </div>
          }
        >
          <Routes>
            <Route className="" path={"/Button1"} element={<ButtonPrimary>Hello</ButtonPrimary>}/>
            <Route path={"/Button2"} element={<ButtonSecondary>Hello</ButtonSecondary>}/>
          <Route path={"/Button3"} element={<ButtonThird>Hello</ButtonThird>}/>


            <Route path="/practice" element={<QuickActions2/>} />
            <Route path="/stats" element={<StatsSection />} />
            <Route path="/aimessage" element={<AiMessageGraph />} />
            <Route path="/dashboard" element={<DashboardNavbar />} />
            {/* Public Landing & Auth Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<Auth initialView="login" />} />
            <Route path="/signup" element={<Auth initialView="register" />} />

            {/* Dynamic Role Routes: /admin, /faculty, /student */}
            <Route
              path="/:role"
              element={
                <RoleLayoutWrapper theme={theme} setTheme={setTheme} />
              }
            >
              <Route
                index
                element={<RolePageWrapper Component={Dashboard} />}
              />
              <Route
                path="dashboard"
                element={<RolePageWrapper Component={Dashboard} />}
              />
              <Route
                path="academic"
                element={<RolePageWrapper Component={Academic} />}
              />
              <Route
                path="communication"
                element={<RolePageWrapper Component={Communication} />}
              />
              <Route
                path="automation"
                element={<RolePageWrapper Component={Automation} />}
              />
              <Route
                path="settings"
                element={<RolePageWrapper Component={Settings} />}
              />
              <Route
                path="search"
                element={<RolePageWrapper Component={Search} />}
              />
              <Route
                path="notifications"
                element={<RolePageWrapper Component={Notification} />}
              />
              <Route
                path="profile"
                element={
                  <RolePageWrapper
                    Component={Profile}
                    extraProps={{ theme, setTheme }}
                  />
                }
              />
            </Route>

            {/* Fallback for any unknown path */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </div>
  );
};

export default App;