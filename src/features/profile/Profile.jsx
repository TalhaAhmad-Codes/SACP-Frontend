// import { useState } from "react";
// import { NavLink } from "react-router-dom";
// import {
//   User,
//   Mail,
//   Phone,
//   MapPin,
//   Building2,
//   GraduationCap,
//   ShieldCheck,
//   KeyRound,
//   Camera,
//   Check,
//   Sun,
//   Moon,
//   Settings,
//   LogOut,
//   Bell,
//   Calendar,
//   Award,
// } from "lucide-react";

// const Profile = ({ role = "admin", user, theme = "light", setTheme }) => {
//   const userRole = typeof role === "object" ? role?.role : role || "student";

//   const [isEditing, setIsEditing] = useState(false);
//   const [savedToast, setSavedToast] = useState(false);

//   const [profileData, setProfileData] = useState({
//     name: user?.name || "Alex Morgan",
//     email: user?.email || `${userRole}@sacp.edu`,
//     phone: user?.phone || "+1 (555) 234-8910",
//     department: user?.department || "Computer Science & Engineering",
//     campus: user?.campus || "Main Academic Campus",
//     studentOrStaffId:
//       user?.idNumber ||
//       (userRole === "student" ? "STU-2026-0412" : "FAC-2026-0089"),
//     bio:
//       user?.bio ||
//       "Dedicated to streamlining academic workflows, student engagement, and smart campus communication.",
//     avatar:
//       user?.avatar ||
//       "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80",
//   });

//   const [passwordForm, setPasswordForm] = useState({
//     currentPassword: "",
//     newPassword: "",
//     confirmPassword: "",
//   });
//   const [passwordStatus, setPasswordStatus] = useState(null);

//   const handleFieldChange = (field, value) => {
//     setProfileData((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleSaveProfile = (e) => {
//     e.preventDefault();
//     setIsEditing(false);
//     setSavedToast(true);
//     setTimeout(() => setSavedToast(false), 3000);
//   };

//   const handleAvatarChange = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const previewUrl = URL.createObjectURL(file);
//     setProfileData((prev) => ({ ...prev, avatar: previewUrl }));
//   };

//   const handlePasswordSubmit = (e) => {
//     e.preventDefault();
//     if (!passwordForm.currentPassword || !passwordForm.newPassword) {
//       setPasswordStatus({
//         type: "error",
//         message: "Please fill in all password fields.",
//       });
//       return;
//     }
//     if (passwordForm.newPassword !== passwordForm.confirmPassword) {
//       setPasswordStatus({
//         type: "error",
//         message: "New password and confirmation do not match.",
//       });
//       return;
//     }
//     setPasswordStatus({
//       type: "success",
//       message: "Password updated successfully.",
//     });
//     setPasswordForm({
//       currentPassword: "",
//       newPassword: "",
//       confirmPassword: "",
//     });
//     setTimeout(() => setPasswordStatus(null), 3500);
//   };

//   const roleLabel =
//     userRole.charAt(0).toUpperCase() + userRole.slice(1).toLowerCase();

//   return (
//     <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
//       {/* Save Notification Banner */}
//       {savedToast && (
//         <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-sm font-medium">
//           <Check size={18} strokeWidth={2.4} />
//           <span>Your profile changes have been saved.</span>
//         </div>
//       )}

//       {/* =====================================================================
//           1. PROFILE HERO CARD
//          ===================================================================== */}
//       <div className="bg-sidebar-bg border border-sidebar-border rounded-2xl overflow-hidden shadow-xs">
//         {/* Cover Banner */}
//         <div className="h-28 sm:h-36 bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 relative" />

//         <div className="px-5 sm:px-8 pb-6">
//           <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-12 sm:-mt-14">
//             {/* Avatar + Name + Role */}
//             <div className="flex flex-col sm:flex-row sm:items-end gap-4">
//               <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0">
//                 <img
//                   src={profileData.avatar}
//                   alt={profileData.name}
//                   className="w-full h-full rounded-2xl object-cover border-4 border-sidebar-bg shadow-md"
//                 />
//                 <label
//                   htmlFor="profile-avatar-upload"
//                   title="Change profile photo"
//                   className="absolute -bottom-1.5 -right-1.5 w-8 h-8 rounded-full bg-sidebar-active text-white flex items-center justify-center shadow-md cursor-pointer hover:opacity-90 transition-opacity"
//                 >
//                   <Camera size={15} />
//                   <input
//                     id="profile-avatar-upload"
//                     type="file"
//                     accept="image/*"
//                     onChange={handleAvatarChange}
//                     className="hidden"
//                   />
//                 </label>
//               </div>

//               <div className="pb-1">
//                 <div className="flex flex-wrap items-center gap-2">
//                   <h1 className="text-xl sm:text-2xl font-bold text-sidebar-text">
//                     {profileData.name}
//                   </h1>
//                   <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sidebar-active-soft text-sidebar-active border border-blue-200/70 dark:border-blue-500/30">
//                     {roleLabel}
//                   </span>
//                 </div>
//                 <p className="text-sm text-sidebar-text-muted mt-0.5">
//                   {profileData.department} • ID: {profileData.studentOrStaffId}
//                 </p>
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="flex items-center gap-2.5 self-start sm:self-end">
//               {!isEditing ? (
//                 <button
//                   type="button"
//                   onClick={() => setIsEditing(true)}
//                   className="px-4 py-2 rounded-xl bg-sidebar-active text-white text-sm font-medium hover:opacity-95 transition-opacity cursor-pointer"
//                 >
//                   Edit Profile
//                 </button>
//               ) : (
//                 <>
//                   <button
//                     type="button"
//                     onClick={() => setIsEditing(false)}
//                     className="px-4 py-2 rounded-xl border border-sidebar-border text-sidebar-text text-sm font-medium hover:bg-sidebar-hover transition-colors cursor-pointer"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="button"
//                     onClick={handleSaveProfile}
//                     className="px-4 py-2 rounded-xl bg-sidebar-active text-white text-sm font-medium hover:opacity-95 transition-opacity cursor-pointer"
//                   >
//                     Save Changes
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>

//           {/* Bio */}
//           <p className="mt-4 text-sm text-sidebar-text-muted max-w-3xl leading-relaxed">
//             {profileData.bio}
//           </p>

//           {/* Quick Stats Row */}
//           <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-6 pt-5 border-t border-sidebar-border">
//             <div className="flex items-center gap-3 p-3 rounded-xl bg-sidebar-search-bg/60 border border-sidebar-border">
//               <div className="w-9 h-9 rounded-lg bg-sidebar-active-soft text-sidebar-active flex items-center justify-center shrink-0">
//                 <GraduationCap size={18} />
//               </div>
//               <div className="min-w-0">
//                 <p className="text-xs text-sidebar-text-muted truncate">
//                   Active Courses
//                 </p>
//                 <p className="text-base font-bold text-sidebar-text">6</p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3 p-3 rounded-xl bg-sidebar-search-bg/60 border border-sidebar-border">
//               <div className="w-9 h-9 rounded-lg bg-sidebar-active-soft text-sidebar-active flex items-center justify-center shrink-0">
//                 <Calendar size={18} />
//               </div>
//               <div className="min-w-0">
//                 <p className="text-xs text-sidebar-text-muted truncate">
//                   Attendance
//                 </p>
//                 <p className="text-base font-bold text-sidebar-text">96%</p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3 p-3 rounded-xl bg-sidebar-search-bg/60 border border-sidebar-border">
//               <div className="w-9 h-9 rounded-lg bg-sidebar-active-soft text-sidebar-active flex items-center justify-center shrink-0">
//                 <Award size={18} />
//               </div>
//               <div className="min-w-0">
//                 <p className="text-xs text-sidebar-text-muted truncate">
//                   Status
//                 </p>
//                 <p className="text-base font-bold text-emerald-600 dark:text-emerald-400">
//                   Verified
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* =====================================================================
//           2. MAIN GRID: PERSONAL DETAILS + SECURITY + MOBILE/QUICK ACTIONS
//          ===================================================================== */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Left 2 Columns: Personal & Academic Information */}
//         <div className="lg:col-span-2 space-y-6">
//           <form
//             onSubmit={handleSaveProfile}
//             className="bg-sidebar-bg border border-sidebar-border rounded-2xl p-5 sm:p-6 shadow-xs space-y-5"
//           >
//             <div className="flex items-center justify-between border-b border-sidebar-border pb-3">
//               <h2 className="text-base font-semibold text-sidebar-text">
//                 Personal & Academic Information
//               </h2>
//               <span className="text-xs text-sidebar-text-muted">
//                 {isEditing ? "Editing mode" : "Read-only"}
//               </span>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               {/* Full Name */}
//               <div>
//                 <label className="block text-xs font-medium text-sidebar-text-muted mb-1.5">
//                   Full Name
//                 </label>
//                 <div className="relative flex items-center">
//                   <User
//                     size={16}
//                     className="absolute left-3 text-sidebar-text-muted pointer-events-none"
//                   />
//                   <input
//                     type="text"
//                     disabled={!isEditing}
//                     value={profileData.name}
//                     onChange={(e) => handleFieldChange("name", e.target.value)}
//                     className="w-full h-10 pl-9 pr-3 rounded-xl bg-sidebar-search-bg border border-sidebar-border text-sm text-sidebar-text disabled:opacity-75 focus:border-blue-500 outline-none"
//                   />
//                 </div>
//               </div>

//               {/* Email */}
//               <div>
//                 <label className="block text-xs font-medium text-sidebar-text-muted mb-1.5">
//                   Institutional Email
//                 </label>
//                 <div className="relative flex items-center">
//                   <Mail
//                     size={16}
//                     className="absolute left-3 text-sidebar-text-muted pointer-events-none"
//                   />
//                   <input
//                     type="email"
//                     disabled={!isEditing}
//                     value={profileData.email}
//                     onChange={(e) => handleFieldChange("email", e.target.value)}
//                     className="w-full h-10 pl-9 pr-3 rounded-xl bg-sidebar-search-bg border border-sidebar-border text-sm text-sidebar-text disabled:opacity-75 focus:border-blue-500 outline-none"
//                   />
//                 </div>
//               </div>

//               {/* Phone */}
//               <div>
//                 <label className="block text-xs font-medium text-sidebar-text-muted mb-1.5">
//                   Phone Number
//                 </label>
//                 <div className="relative flex items-center">
//                   <Phone
//                     size={16}
//                     className="absolute left-3 text-sidebar-text-muted pointer-events-none"
//                   />
//                   <input
//                     type="tel"
//                     disabled={!isEditing}
//                     value={profileData.phone}
//                     onChange={(e) => handleFieldChange("phone", e.target.value)}
//                     className="w-full h-10 pl-9 pr-3 rounded-xl bg-sidebar-search-bg border border-sidebar-border text-sm text-sidebar-text disabled:opacity-75 focus:border-blue-500 outline-none"
//                   />
//                 </div>
//               </div>

//               {/* Department */}
//               <div>
//                 <label className="block text-xs font-medium text-sidebar-text-muted mb-1.5">
//                   Department
//                 </label>
//                 <div className="relative flex items-center">
//                   <Building2
//                     size={16}
//                     className="absolute left-3 text-sidebar-text-muted pointer-events-none"
//                   />
//                   <input
//                     type="text"
//                     disabled={!isEditing}
//                     value={profileData.department}
//                     onChange={(e) =>
//                       handleFieldChange("department", e.target.value)
//                     }
//                     className="w-full h-10 pl-9 pr-3 rounded-xl bg-sidebar-search-bg border border-sidebar-border text-sm text-sidebar-text disabled:opacity-75 focus:border-blue-500 outline-none"
//                   />
//                 </div>
//               </div>

//               {/* Campus */}
//               <div className="sm:col-span-2">
//                 <label className="block text-xs font-medium text-sidebar-text-muted mb-1.5">
//                   Campus Location
//                 </label>
//                 <div className="relative flex items-center">
//                   <MapPin
//                     size={16}
//                     className="absolute left-3 text-sidebar-text-muted pointer-events-none"
//                   />
//                   <input
//                     type="text"
//                     disabled={!isEditing}
//                     value={profileData.campus}
//                     onChange={(e) =>
//                       handleFieldChange("campus", e.target.value)
//                     }
//                     className="w-full h-10 pl-9 pr-3 rounded-xl bg-sidebar-search-bg border border-sidebar-border text-sm text-sidebar-text disabled:opacity-75 focus:border-blue-500 outline-none"
//                   />
//                 </div>
//               </div>

//               {/* Bio */}
//               <div className="sm:col-span-2">
//                 <label className="block text-xs font-medium text-sidebar-text-muted mb-1.5">
//                   Bio
//                 </label>
//                 <textarea
//                   rows={3}
//                   disabled={!isEditing}
//                   value={profileData.bio}
//                   onChange={(e) => handleFieldChange("bio", e.target.value)}
//                   className="w-full p-3 rounded-xl bg-sidebar-search-bg border border-sidebar-border text-sm text-sidebar-text disabled:opacity-75 focus:border-blue-500 outline-none resize-none"
//                 />
//               </div>
//             </div>

//             {isEditing && (
//               <div className="flex justify-end pt-2">
//                 <button
//                   type="submit"
//                   className="px-5 py-2 rounded-xl bg-sidebar-active text-white text-sm font-medium hover:opacity-95 transition-opacity cursor-pointer"
//                 >
//                   Save Profile
//                 </button>
//               </div>
//             )}
//           </form>

//           {/* Security & Password Card */}
//           <form
//             onSubmit={handlePasswordSubmit}
//             className="bg-sidebar-bg border border-sidebar-border rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
//           >
//             <div className="flex items-center gap-2 border-b border-sidebar-border pb-3">
//               <ShieldCheck size={18} className="text-sidebar-active" />
//               <h2 className="text-base font-semibold text-sidebar-text">
//                 Security & Password
//               </h2>
//             </div>

//             {passwordStatus && (
//               <div
//                 className={`px-3.5 py-2.5 rounded-xl text-xs font-medium border ${
//                   passwordStatus.type === "success"
//                     ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300"
//                     : "bg-red-50 dark:bg-red-950/60 border-red-200 dark:border-red-800 text-red-600 dark:text-red-300"
//                 }`}
//               >
//                 {passwordStatus.message}
//               </div>
//             )}

//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//               <div>
//                 <label className="block text-xs font-medium text-sidebar-text-muted mb-1.5">
//                   Current Password
//                 </label>
//                 <div className="relative flex items-center">
//                   <KeyRound
//                     size={15}
//                     className="absolute left-3 text-sidebar-text-muted pointer-events-none"
//                   />
//                   <input
//                     type="password"
//                     value={passwordForm.currentPassword}
//                     onChange={(e) =>
//                       setPasswordForm((p) => ({
//                         ...p,
//                         currentPassword: e.target.value,
//                       }))
//                     }
//                     placeholder="••••••••"
//                     className="w-full h-10 pl-9 pr-3 rounded-xl bg-sidebar-search-bg border border-sidebar-border text-sm text-sidebar-text focus:border-blue-500 outline-none"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-medium text-sidebar-text-muted mb-1.5">
//                   New Password
//                 </label>
//                 <input
//                   type="password"
//                   value={passwordForm.newPassword}
//                   onChange={(e) =>
//                     setPasswordForm((p) => ({
//                       ...p,
//                       newPassword: e.target.value,
//                     }))
//                   }
//                   placeholder="••••••••"
//                   className="w-full h-10 px-3 rounded-xl bg-sidebar-search-bg border border-sidebar-border text-sm text-sidebar-text focus:border-blue-500 outline-none"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-medium text-sidebar-text-muted mb-1.5">
//                   Confirm Password
//                 </label>
//                 <input
//                   type="password"
//                   value={passwordForm.confirmPassword}
//                   onChange={(e) =>
//                     setPasswordForm((p) => ({
//                       ...p,
//                       confirmPassword: e.target.value,
//                     }))
//                   }
//                   placeholder="••••••••"
//                   className="w-full h-10 px-3 rounded-xl bg-sidebar-search-bg border border-sidebar-border text-sm text-sidebar-text focus:border-blue-500 outline-none"
//                 />
//               </div>
//             </div>

//             <div className="flex justify-end pt-1">
//               <button
//                 type="submit"
//                 className="px-4 py-2 rounded-xl border border-sidebar-border bg-sidebar-search-bg hover:bg-sidebar-hover text-sidebar-text text-sm font-medium transition-colors cursor-pointer"
//               >
//                 Update Password
//               </button>
//             </div>
//           </form>
//         </div>

//         {/* Right Column: Appearance, Quick Navigation & Account Actions */}
//         <div className="space-y-6">
//           {/* Appearance / Theme Card */}
//           <div className="bg-sidebar-bg border border-sidebar-border rounded-2xl p-5 shadow-xs space-y-4">
//             <h2 className="text-base font-semibold text-sidebar-text">
//               Appearance
//             </h2>
//             <p className="text-xs text-sidebar-text-muted">
//               Switch between Light and Dark mode across your workspace.
//             </p>

//             <div
//               role="group"
//               aria-label="Theme switcher"
//               className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-sidebar-search-bg border border-sidebar-border"
//             >
//               <button
//                 type="button"
//                 onClick={() => setTheme?.("light")}
//                 className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
//                   theme === "light"
//                     ? "bg-sidebar-active text-white shadow-xs"
//                     : "text-sidebar-text-muted hover:text-sidebar-text"
//                 }`}
//               >
//                 <Sun size={16} />
//                 <span>Light</span>
//               </button>

//               <button
//                 type="button"
//                 onClick={() => setTheme?.("dark")}
//                 className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
//                   theme === "dark"
//                     ? "bg-sidebar-active text-white shadow-xs"
//                     : "text-sidebar-text-muted hover:text-sidebar-text"
//                 }`}
//               >
//                 <Moon size={16} />
//                 <span>Dark</span>
//               </button>
//             </div>
//           </div>

//           {/* Account & Navigation Links */}
//           <div className="bg-sidebar-bg border border-sidebar-border rounded-2xl p-5 shadow-xs space-y-2">
//             <h2 className="text-base font-semibold text-sidebar-text mb-3">
//               Account & Preferences
//             </h2>

//             <NavLink
//               to={`/${userRole}/settings`}
//               className="flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium text-sidebar-text hover:bg-sidebar-hover transition-colors"
//             >
//               <span className="flex items-center gap-3">
//                 <Settings size={18} className="text-sidebar-text-muted" />
//                 <span>System Settings</span>
//               </span>
//             </NavLink>

//             <NavLink
//               to={`/${userRole}/communication`}
//               className="flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium text-sidebar-text hover:bg-sidebar-hover transition-colors"
//             >
//               <span className="flex items-center gap-3">
//                 <Bell size={18} className="text-sidebar-text-muted" />
//                 <span>Notifications & Alerts</span>
//               </span>
//               <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-sidebar-active-soft text-sidebar-active">
//                 3
//               </span>
//             </NavLink>

//             <div className="my-2 border-t border-sidebar-border" />

//             <NavLink
//               to="/login"
//               className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
//             >
//               <LogOut size={18} />
//               <span>Log Out</span>
//             </NavLink>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;



const Profile = () => {
  return (
    <div>Profile</div>
  )
}

export default Profile