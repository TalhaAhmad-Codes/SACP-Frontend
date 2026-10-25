import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./shared/components/Dashboard/Layout";
import Dashboard from "@features/dashboard/Dashboard";
import Academic from "@features/academics/Academic";
import Communication from "@features/communication/Communication";
import Automation from "@features/automation/Automation";
import Settings from "@features/settings/Settings";
const HomePage = lazy(() => import("@features/landing-page/pages/HomePage"));
const AboutPage = lazy(() => import("@features/landing-page/pages/AboutPage"));
const ContactPage = lazy(
  () => import("@features/landing-page/pages/ContactPage"),
);
const Auth = lazy(() => import("@features/auth/Auth"));

const App = () => {
  return (
    <div className="app max-w-screen">
      <BrowserRouter>
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center text-base text-gray-600">
              Loading...
            </div>
          }
        >
          <Routes>
            <Route path="/dashboard" element={<Layout/>} >
              <Route index element={<Dashboard/>} />
              <Route path="academic" element={<Academic/>}/>
              <Route path="communication" element={<Communication/>}/>
              <Route path="automation" element={<Automation/>}/>
              <Route path="settings" element={<Settings/>}/>
            </Route>
            
            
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
