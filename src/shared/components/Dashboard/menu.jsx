// src/shared/components/Dashboard/menu.jsx - Sahi
import { BookOpenText, LayoutDashboard, Send, Settings, Workflow } from "lucide-react";

export const menu = [
    { id: "dashboard", title: "Dashboard", icon: <LayoutDashboard size={30} strokeWidth={2.25} />, path: "/dashboard", role: ["admin", "faculty", "student"] },
    { id: "academic", title: "Academic", icon: <BookOpenText size={30} strokeWidth={2.25} />, path: "/dashboard/academic", role: ["admin", "faculty", "student"] },
    { id: "communication", title: "Communication", icon: <Send size={30} strokeWidth={2.25} />, path: "/dashboard/communication", role: ["admin", "faculty", "student"] },
    { id: "automation", title: "Automation", icon: <Workflow size={30} strokeWidth={2.25} />, path: "/dashboard/automation", role: ["admin", "faculty"] },
];

export const bottomMenu = [
    { id: "settings", title: "Settings", icon: <Settings size={30} strokeWidth={2.25} />, path: "/dashboard/settings", role: ["admin", "faculty", "student"] },
];