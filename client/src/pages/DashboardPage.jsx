import { useNavigate } from 'react-router-dom';
import { LogOut, MessageSquare, User, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import useAuthStore from '../store/useAuthStore';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout, isLoading } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-950 p-4">
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Navbar */}
      <header className="relative max-w-5xl mx-auto flex items-center justify-between py-4 px-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl mt-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center shadow-md shadow-emerald-500/30">
            <MessageSquare size={15} className="text-white" />
          </div>
          <span className="text-white font-semibold text-sm">ChatApp</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <User size={14} />
            <span>{user?.email}</span>
          </div>
          <Button
            variant="ghost"
            isLoading={isLoading}
            onClick={handleLogout}
            className="!w-auto px-3 py-1.5 text-xs gap-1.5"
          >
            <LogOut size={13} />
            Logout
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="relative max-w-5xl mx-auto mt-12 flex flex-col items-center text-center gap-6">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center shadow-xl shadow-emerald-500/30">
          <Sparkles size={28} className="text-white" />
        </div>

        <div>
          <h1 className="text-4xl font-bold text-white mb-3">
            Welcome, {user?.email?.split('@')[0]}!
          </h1>
          <p className="text-white/50 text-lg max-w-md">
            You&apos;re successfully authenticated. Your dashboard is ready.
          </p>
        </div>

        {/* Stats / placeholder cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mt-6">
          {[
            { label: 'Messages', value: '0', desc: 'Total messages sent' },
            { label: 'Contacts', value: '0', desc: 'Connected users' },
            { label: 'Status', value: 'Online', desc: 'Current presence' },
          ].map((card) => (
            <div
              key={card.label}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-left hover:border-emerald-500/40 hover:bg-white/8 transition-all duration-200"
            >
              <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-1">
                {card.label}
              </p>
              <p className="text-3xl font-bold text-white mb-1">{card.value}</p>
              <p className="text-white/40 text-sm">{card.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
