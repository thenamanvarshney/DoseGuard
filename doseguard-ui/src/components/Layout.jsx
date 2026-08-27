import { Outlet, Link } from 'react-router-dom';
import { Pill, Bell, Settings, User } from 'lucide-react';

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <div className="bg-blue-50 p-2.5 rounded-lg shadow-sm border border-blue-100">
                  <Pill className="h-5 w-5 text-blue-600" />
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-900">DoseGuard</span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-3 sm:space-x-4">
              <button className="p-2 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
                <Bell className="h-5 w-5" />
              </button>
              <button className="p-2 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
                <Settings className="h-5 w-5" />
              </button>
              <div className="h-8 w-8 ml-2 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 shadow-sm cursor-pointer hover:bg-slate-200 transition-colors">
                <User className="h-4 w-4 text-slate-600" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
