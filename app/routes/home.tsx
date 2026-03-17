import { Link } from "react-router";
import { useAuth } from "~/context/AuthContext";
import AuthGuard from "~/components/AuthGuard";
import { HiLightningBolt, HiCalendar, HiClock, HiCurrencyDollar, HiLogout, HiSearch, HiPlus, HiClipboardList } from "react-icons/hi";

export function meta() {
  return [
    { title: "Dashboard | VolunteerHub" },
    { name: "description", content: "Tactile Volunteer Management Dashboard" },
  ];
}

function LandingContent() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#f0f2f5] dark:bg-[#0f1114] font-sans p-4 sm:p-8">
      {/* --- Skeuomorphic Navigation --- */}
      <nav className="max-w-7xl mx-auto mb-10 px-6 py-4 rounded-[30px] bg-[#f0f2f5] dark:bg-[#121417] shadow-[20px_20px_60px_#d1d9e6,-20px_-20px_60px_#ffffff] dark:shadow-[10px_10px_30px_#050607,-10px_-10px_30px_#1a1e24] flex items-center justify-between border border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#ff6b00] rounded-xl shadow-[0_0_15px_rgba(255,107,0,0.4)] flex items-center justify-center">
            <HiLightningBolt className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-black tracking-tighter text-slate-900 dark:text-white uppercase italic">VolunteerHub</span>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-2xl shadow-[inset_4px_4px_8px_#ced1d6,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#08090a,inset_-4px_-4px_8px_#1c2025]">
            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_#ff6b00]" />
            <span className="text-xs font-black text-slate-600 dark:text-slate-400 uppercase tracking-widest">{user?.username}</span>
          </div>
          <button
            onClick={logout}
            className="p-3 rounded-xl bg-[#f0f2f5] dark:bg-[#121417] shadow-[5px_5px_10px_#ced1d6,-5px_-5px_10px_#ffffff] dark:shadow-[5px_5px_10px_#08090a,-5px_-5px_10px_#1c2025] hover:text-orange-500 active:shadow-[inset_2px_2px_5px_#ced1d6] transition-all"
          >
            <HiLogout size={20} />
          </button>
        </div>
      </nav>

      {/* --- Main Content --- */}
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">
            Command Center
          </h1>
          <div className="h-1.5 w-20 bg-[#ff6b00] mt-2 rounded-full shadow-[0_0_15px_#ff6b00]" />
        </div>

        {/* Stats Grid - Tactile Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <StatCard label="Events" value="0" icon={<HiCalendar />} color="orange" />
          <StatCard label="Pending" value="0" icon={<HiClipboardList />} color="slate" />
          <StatCard label="Hours" value="0" icon={<HiClock />} color="slate" />
          <StatCard label="Impact" value="$0" icon={<HiCurrencyDollar />} color="slate" />
        </div>

        {/* Quick Actions - Pressed Surface */}
        <div className="p-10 rounded-[40px] bg-[#f0f2f5] dark:bg-[#121417] shadow-[inset_10px_10px_20px_#ced1d6,inset_-10px_-10px_20px_#ffffff] dark:shadow-[inset_10px_10px_20px_#08090a,inset_-10px_-10px_20px_#1c2025] border border-white/5 mb-16">
          <div className="mb-8">
            <h2 className="text-xl font-black text-slate-800 dark:text-slate-200 tracking-widest uppercase">Quick Actions</h2>
            <p className="text-sm text-slate-500 font-bold uppercase tracking-tighter mt-1 opacity-60">Initialize Operations</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <ActionBtn to="/events" icon={<HiSearch />} label="Browse Events" sub="Explore missions" />
            <ActionBtn to="#" icon={<HiPlus />} label="Log Hours" sub="Record impact" />
            <ActionBtn to="#" icon={<HiClipboardList />} label="My Tasks" sub="Current objectives" />
          </div>
        </div>

        {/* Account Info - Physical Plate */}
        <div className="rounded-[40px] bg-[#f0f2f5] dark:bg-[#121417] shadow-[20px_20px_60px_#ced1d6,-20px_-20px_60px_#ffffff] dark:shadow-[15px_15px_40px_#08090a,-10px_-10px_40px_#1c2025] p-10 border border-white/10">
          <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-widest mb-10">Access Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <InfoBlock label="Operator" value={user?.username} />
            <InfoBlock label="Secure Email" value={user?.email} />
            <InfoBlock label="Clearance" value={user?.role} />
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Sub-components for Skeuomorphic Style ---

function StatCard({ label, value, icon, color }: any) {
  return (
    <div className="p-6 rounded-3xl bg-[#f0f2f5] dark:bg-[#121417] shadow-[10px_10px_20px_#ced1d6,-10px_-10px_20px_#ffffff] dark:shadow-[10px_10px_20px_#08090a,-5px_-5px_20px_#1c2025] border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{label}</span>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color === 'orange' ? 'bg-[#ff6b00] text-white shadow-[0_0_10px_#ff6b00]' : 'shadow-[inset_2px_2px_5px_#ced1d6] dark:shadow-[inset_2px_2px_5px_#000] text-slate-400'}`}>
          {icon}
        </div>
      </div>
      <div className="text-3xl font-black text-slate-900 dark:text-white">{value}</div>
    </div>
  );
}

function ActionBtn({ to, icon, label, sub }: any) {
  return (
    <Link to={to} className="flex flex-col items-center gap-4 p-8 rounded-3xl bg-[#f0f2f5] dark:bg-[#121417] shadow-[8px_8px_16px_#ced1d6,-8px_-8px_16px_#ffffff] dark:shadow-[8px_8px_16px_#08090a,-4px_-4px_16px_#1c2025] group hover:shadow-[inset_4px_4px_8px_#ced1d6] dark:hover:shadow-[inset_4px_4px_8px_#000] transition-all">
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#f0f2f5] dark:bg-[#121417] shadow-[inset_4px_4px_8px_#ced1d6,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#08090a,inset_-4px_-4px_8px_#1c2025] group-hover:text-orange-500 transition-colors">
        {icon}
      </div>
      <div className="text-center">
        <div className="font-black text-slate-900 dark:text-white uppercase tracking-tighter">{label}</div>
        <div className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-widest">{sub}</div>
      </div>
    </Link>
  );
}

function InfoBlock({ label, value }: any) {
  return (
    <div className="space-y-1">
      <div className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em]">{label}</div>
      <div className="text-lg font-bold text-slate-800 dark:text-slate-200 tracking-tight truncate">
        {value || "—"}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <AuthGuard>
      <LandingContent />
    </AuthGuard>
  );
}