import React, { useState } from "react";

const Dashboard = ({ user, onLogout }) => {
  const [activeNav, setActiveNav] = useState("dashboard");

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* LEFT SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-100 flex flex-col justify-between shrink-0">
        <div>
          {/* Brand Header */}
          <div className="px-6 py-5 border-b border-slate-800">
            <h1 className="text-lg font-bold tracking-tight text-white">
              Learn Log Reg
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">Workspace</p>
          </div>

          {/* Sidebar Menu */}
          <nav className="p-4 space-y-1.5">
            <button
              type="button"
              onClick={() => setActiveNav("dashboard")}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                activeNav === "dashboard"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              Dashboard
            </button>
          </nav>
        </div>

        {/* Logged-in User & Logout */}
        <div className="p-4 border-t border-slate-800">
          <div className="mb-3 px-1">
            <p className="text-sm font-semibold text-white truncate">
              {user?.username}
            </p>
            <p className="text-xs text-slate-400 truncate">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="w-full py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition cursor-pointer"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* RIGHT MAIN CONTENT AREA */}
      <main className="flex-1 p-6 sm:p-8">
        {/* Top Bar */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-6 border-b border-slate-200 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 capitalize">
              {activeNav}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Welcome, <span className="font-medium text-slate-700">{user?.username}</span>
            </p>
          </div>
        </header>

        {/* Empty Main Canvas — Ready for Your Next Feature */}
        <section className="bg-white rounded-2xl border border-slate-200 min-h-[420px] p-6 shadow-sm">
          {/* Implement your form, table, or CRUD view here next */}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;