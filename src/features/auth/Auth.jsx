// src/features/auth/Auth.jsx
import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./Auth.css";

const Auth = ({ initialView = "login" }) => {
  const [view, setView] = useState(initialView);

  return (
    <div className="app relative min-h-screen w-full px-6 py-10 sm:px-0 flex flex-col justify-center items-center overflow-hidden text-auth-body-text">
      <div className="relative z-10 w-full flex justify-center items-center">
        {view === "login" ? (
          <Login onNavigate={() => setView("register")} />
        ) : (
          <Register onNavigate={() => setView("login")} />
        )}
      </div>
    </div>
  );
};

export default Auth;
