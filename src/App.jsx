import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./shared/components/Dashboard/Layout";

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
const App = () => {
  const userRole = "student"; // Replace with actual auth context logic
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
    <div className={`app max-w-screen ${theme === "dark" ? "dark" : ""}`}>
      <BrowserRouter>
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center text-base text-gray-600 dark:text-gray-300">
              Loading...
            </div>
          }
        >
          <Routes>
            {/* Nested Dashboard Layout (Renders child routes via <Outlet />) */}
            <Route
              path={`/${userRole}`}
              element={
                <Layout
                  role={userRole}
                  theme={theme}
                  setTheme={(newTheme) => setTheme(newTheme)}
                />
              }
            >
              <Route index element={<Dashboard role={userRole} />} />
              <Route path="dashboard" element={<Dashboard role={userRole} />} />
              <Route path="academic" element={<Academic />} />
              <Route path="communication" element={<Communication />} />
              <Route path="automation" element={<Automation />} />
              <Route path="settings" element={<Settings />} />
              <Route path="search" element={<Search role={userRole} />} />
              <Route path="notifications" element={<Notification role={userRole} />} />

              <Route
                path="profile"
                element={
                  <Profile
                    role={userRole}
                    theme={theme}
                    setTheme={(newTheme) => setTheme(newTheme)}
                  />
                }
              />
            </Route>

            {/* Public Landing & Auth Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<Auth initialView={"login"} />} />
            <Route path="/signup" element={<Auth initialView={"register"} />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </div>
  );
};

export default App;