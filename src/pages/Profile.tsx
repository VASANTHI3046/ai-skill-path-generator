import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { mockAchievements } from "@/services/mockData";
import { User, Mail, Briefcase, Building, Edit2, Save, LogOut, Sun, Moon, Bell } from "lucide-react";

const Profile: React.FC = () => {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [jobTitle, setJobTitle] = useState(user?.jobTitle || "");
  const [company, setCompany] = useState(user?.company || "");
  const [darkMode, setDarkMode] = useState(document.documentElement.getAttribute("data-theme") === "dark");
  const [notifications, setNotifications] = useState(true);

  const handleSave = () => {
    updateUser({ name, bio, jobTitle, company });
    setIsEditing(false);
  };

  const handleLogout = () => { logout(); navigate("/"); };

  const toggleTheme = () => {
    const newTheme = !darkMode;
    setDarkMode(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme ? "dark" : "light");
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-heading font-bold">Profile</h1>

      <div className="card bg-base-100 border border-base-200 shadow-sm">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="avatar"><div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">{user?.avatar ? <img src={user.avatar} alt={user.name} /> : <div className="bg-primary text-primary-content flex items-center justify-center text-3xl font-bold">{user?.name?.charAt(0)}</div>}</div></div>
            <div className="flex-1 text-center sm:text-left">
              {isEditing ? <input className="input input-bordered w-full max-w-xs font-heading font-bold text-xl" value={name} onChange={(e) => setName(e.target.value)} /> : <h2 className="text-xl font-heading font-bold">{user?.name}</h2>}
              <p className="text-base-content/60">{user?.email}</p>
              <div className="flex items-center justify-center sm:justify-start gap-4 mt-2 text-sm text-base-content/60">
                <span>🔥 {user?.streak} day streak</span>
                <span>📚 {user?.skillsCompleted} skills</span>
                <span>⏱️ {user?.totalHours}h learned</span>
              </div>
            </div>
            <button onClick={() => isEditing ? handleSave() : setIsEditing(true)} className="btn btn-primary gap-2">{isEditing ? <><Save className="w-4 h-4" />Save</> : <><Edit2 className="w-4 h-4" />Edit</>}</button>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 border border-base-200 shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-lg font-heading mb-4">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control"><label className="label"><span className="label-text flex items-center gap-2"><User className="w-4 h-4" />Bio</span></label>{isEditing ? <textarea className="textarea textarea-bordered" value={bio} onChange={(e) => setBio(e.target.value)} /> : <p className="py-2 text-base-content/70">{bio || "No bio added"}</p>}</div>
            <div className="form-control"><label className="label"><span className="label-text flex items-center gap-2"><Briefcase className="w-4 h-4" />Job Title</span></label>{isEditing ? <input className="input input-bordered" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} /> : <p className="py-2 text-base-content/70">{jobTitle || "Not specified"}</p>}</div>
            <div className="form-control"><label className="label"><span className="label-text flex items-center gap-2"><Building className="w-4 h-4" />Company</span></label>{isEditing ? <input className="input input-bordered" value={company} onChange={(e) => setCompany(e.target.value)} /> : <p className="py-2 text-base-content/70">{company || "Not specified"}</p>}</div>
            <div className="form-control"><label className="label"><span className="label-text flex items-center gap-2"><Mail className="w-4 h-4" />Email</span></label><p className="py-2 text-base-content/70">{user?.email}</p></div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 border border-base-200 shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-lg font-heading mb-4">Achievements</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {mockAchievements.map((a) => (<div key={a.id} className={`text-center p-3 rounded-lg border ${a.earned ? "border-primary bg-primary/5" : "border-base-300 opacity-50"}`}><div className="text-2xl">{a.icon}</div><div className="text-xs font-medium mt-1">{a.title}</div></div>))}
          </div>
        </div>
      </div>

      <div className="card bg-base-100 border border-base-200 shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-lg font-heading mb-4">Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between"><div className="flex items-center gap-3">{darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}<span>Dark Mode</span></div><input type="checkbox" className="toggle toggle-primary" checked={darkMode} onChange={toggleTheme} /></div>
            <div className="flex items-center justify-between"><div className="flex items-center gap-3"><Bell className="w-5 h-5" /><span>Notifications</span></div><input type="checkbox" className="toggle toggle-primary" checked={notifications} onChange={() => setNotifications(!notifications)} /></div>
          </div>
          <div className="divider"></div>
          <button onClick={handleLogout} className="btn btn-error btn-outline gap-2"><LogOut className="w-4 h-4" />Logout</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
