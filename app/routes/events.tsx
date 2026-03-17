import { useState, useEffect } from "react";
import { Link } from "react-router";
import { useAuth } from "~/context/AuthContext";
import AuthGuard from "~/components/AuthGuard";
import { getEvents, type EventResponse, registerForEvent } from "~/services/events";
import { 
  HiLightningBolt, HiCalendar, HiClock, HiLocationMarker, 
  HiUser, HiLogout, HiRefresh, HiArrowRight 
} from "react-icons/hi";

export function meta() {
  return [
    { title: "Missions | VolunteerHub" },
    { name: "description", content: "Tactile Event Management Interface" },
  ];
}

function EventsContent() {
  const { user, logout } = useAuth();
  const [events, setEvents] = useState<EventResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | "upcoming">("all");
  const [retryCount, setRetryCount] = useState(0);

  // --- Logic: AbortController & API Sync ---
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    getEvents(filter === "upcoming" ? true : undefined, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setEvents(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.response?.data?.message || "Failed to sync mission data.");
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [filter, retryCount]);

  // --- Logic: Formatting Helpers ---
  const formatDate = (dateStr: string) => 
    new Date(dateStr).toLocaleDateString("en-US", {
      weekday: "short", month: "short", day: "numeric", year: "numeric"
    });

  const spotsPercentage = (e: EventResponse) =>
    e.requiredVolunteers > 0 ? Math.round((e.registeredVolunteers / e.requiredVolunteers) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#f0f2f5] dark:bg-[#0f1114] font-sans p-4 sm:p-8 selection:bg-orange-500 selection:text-white">
      {/* --- Skeuomorphic Navigation --- */}
      <nav className="max-w-7xl mx-auto mb-10 px-6 py-4 rounded-[30px] bg-[#f0f2f5] dark:bg-[#121417] shadow-[20px_20px_60px_#d1d9e6,-20px_-20px_60px_#ffffff] dark:shadow-[10px_10px_30px_#050607,-10px_-10px_30px_#1a1e24] flex items-center justify-between border border-white/10">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[#ff6b00] rounded-xl shadow-[0_0_15px_rgba(255,107,0,0.4)] flex items-center justify-center transition-transform group-hover:scale-110">
              <HiLightningBolt className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-black tracking-tighter text-slate-900 dark:text-white uppercase italic">VolunteerHub</span>
          </Link>
          <div className="hidden md:flex gap-2">
            <NavLink to="/" label="Dashboard" active={false} />
            <NavLink to="/events" label="Missions" active={true} />
          </div>
        </div>

        <div className="flex items-center gap-4">
           <div className="hidden sm:block text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Operator</p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{user?.username}</p>
           </div>
           <button onClick={logout} className="p-3 rounded-xl shadow-[5px_5px_10px_#ced1d6,-5px_-5px_10px_#ffffff] dark:shadow-[5px_5px_10px_#08090a,-5px_-5px_10px_#1c2025] hover:text-orange-500 transition-all active:shadow-[inset_2px_2px_5px_#ced1d6]">
             <HiLogout size={20} />
           </button>
        </div>
      </nav>

      {/* --- Header & Filtering --- */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic leading-none">Mission Deployment</h1>
            <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Sector Analysis & Resource Allocation</p>
          </div>

          <div className="flex p-2 rounded-2xl bg-[#f0f2f5] dark:bg-[#121417] shadow-[inset_4px_4px_8px_#ced1d6,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#08090a,inset_-4px_-4px_8px_#1c2025]">
            <FilterBtn active={filter === "all"} onClick={() => setFilter("all")} label="All Units" />
            <FilterBtn active={filter === "upcoming"} onClick={() => setFilter("upcoming")} label="Upcoming" />
          </div>
        </div>
      </div>

      {/* --- Content Area --- */}
      <div className="max-w-7xl mx-auto">
        {error && (
          <div className="mb-8 p-6 rounded-3xl bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 flex items-center justify-between shadow-[inset_2px_2px_5px_#fecaca]">
            <span className="text-sm font-bold text-red-600 dark:text-red-400 uppercase tracking-tight">{error}</span>
            <button onClick={() => setRetryCount(c => c + 1)} className="p-2 rounded-lg bg-white dark:bg-red-900/20 shadow-md text-red-600 active:shadow-inner">
              <HiRefresh />
            </button>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin shadow-[0_0_15px_rgba(255,107,0,0.2)]" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Establishing Uplink...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {events.map((event) => (
              <EventCard 
                key={event.id} 
                event={event} 
                percentage={spotsPercentage(event)} 
                formatDate={formatDate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// --- Card Component with Action logic ---

function EventCard({ event, percentage, formatDate }: any) {
  const [joining, setJoining] = useState(false);
  const isFull = percentage >= 100;

  async function handleJoin() {
    if (isFull) return;
    setJoining(true);
    try {
      await registerForEvent(event.id);
      window.location.reload(); 
    } catch (err) {
      alert("System Error: Failed to register for mission.");
    } finally {
      setJoining(false);
    }
  }

  return (
    <div className="group rounded-[40px] bg-[#f0f2f5] dark:bg-[#121417] shadow-[15px_15px_30px_#ced1d6,-15px_-15px_30px_#ffffff] dark:shadow-[12px_12px_25px_#08090a,-8px_-8px_25px_#1c2025] border border-white/10 overflow-hidden transition-all duration-300 hover:translate-y-[-4px]">
      <div className="p-8 space-y-6">
        {/* Status Indicators */}
        <div className="flex justify-between items-start">
          <div className="px-3 py-1 rounded-full bg-[#f0f2f5] dark:bg-[#121417] shadow-[inset_2px_2px_4px_#ced1d6,inset_-2px_-2px_4px_#ffffff] dark:shadow-[inset_2px_2px_4px_#000] text-[9px] font-black text-orange-500 uppercase tracking-widest">
            {event.category?.replace("_", " ") || "General"}
          </div>
          <div className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${isFull ? 'bg-red-500' : 'bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]'}`} />
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{event.status || 'Active'}</span>
          </div>
        </div>

        {/* Content */}
        <div className="min-h-[110px]">
          <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter leading-tight mb-2 line-clamp-2 italic">
            {event.title}
          </h3>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed opacity-70">
            {event.description}
          </p>
        </div>

        {/* Metadata Plate */}
        <div className="p-4 rounded-2xl bg-[#f0f2f5] dark:bg-[#121417] shadow-[inset_4px_4px_8px_#ced1d6,inset_-4px_-4px_8px_#ffffff] dark:shadow-[inset_4px_4px_8px_#08090a,inset_-4px_-4px_8px_#1c2025] space-y-3">
          <MetaItem icon={<HiCalendar />} text={formatDate(event.eventDate)} />
          <MetaItem icon={<HiLocationMarker />} text={event.location} />
          <MetaItem icon={<HiUser />} text={event.organizerName || "System Admin"} />
        </div>

        {/* Progress Display */}
        <div className="space-y-3">
          <div className="flex justify-between items-end px-1">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resource Load</span>
            <span className="text-xs font-black text-slate-800 dark:text-white">{event.registeredVolunteers} / {event.requiredVolunteers}</span>
          </div>
          <div className="h-3 w-full bg-[#f0f2f5] dark:bg-[#0f1114] rounded-full shadow-[inset_2px_2px_4px_#ced1d6,inset_-2px_-2px_4px_#ffffff] dark:shadow-[inset_2px_2px_4px_#000] p-0.5 relative overflow-hidden">
             <div 
              className={`h-full rounded-full transition-all duration-1000 ${isFull ? 'bg-red-500 shadow-[0_0_10px_#ef4444]' : 'bg-[#ff6b00] shadow-[0_0_10px_#ff6b00]'}`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-2 flex gap-4">
          <button
            onClick={handleJoin}
            disabled={joining || isFull}
            className={`flex-1 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 relative overflow-hidden group/btn
              ${isFull 
                ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed shadow-[inset_4px_4px_8px_#ced1d6]' 
                : 'bg-[#ff6b00] text-white shadow-[6px_6px_12px_#ced1d6,-6px_-6px_12px_#ffffff] dark:shadow-[6px_6px_12px_#08090a] active:shadow-[inset_4px_4px_8px_#d95b00] active:scale-95'
              }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]" />
            {joining ? "Syncing..." : isFull ? "Sector Full" : "Initialize Join"}
          </button>
          
          <Link 
            to={`/events/${event.id}`}
            className="p-4 rounded-2xl bg-[#f0f2f5] dark:bg-[#121417] shadow-[6px_6px_12px_#ced1d6,-6px_-6px_12px_#ffffff] dark:shadow-[6px_6px_12px_#08090a] text-slate-600 dark:text-slate-400 hover:text-orange-500 active:shadow-[inset_3px_3px_6px_#ced1d6] transition-all"
          >
            <HiArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}

// --- Layout Snippets ---

function NavLink({ to, label, active }: any) {
  return (
    <Link to={to} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${active ? 'bg-[#f0f2f5] dark:bg-[#121417] shadow-[inset_3px_3px_6px_#ced1d6,inset_-3px_-3px_6px_#ffffff] dark:shadow-[inset_3px_3px_6px_#000] text-orange-500' : 'text-slate-400 hover:text-slate-600'}`}>
      {label}
    </Link>
  );
}

function FilterBtn({ active, onClick, label }: any) {
  return (
    <button onClick={onClick} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${active ? 'bg-[#ff6b00] text-white shadow-[0_5px_15px_rgba(255,107,0,0.3)]' : 'text-slate-400'}`}>
      {label}
    </button>
  );
}

function MetaItem({ icon, text }: any) {
  return (
    <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
      <div className="text-orange-500 text-sm">{icon}</div>
      <span className="text-[10px] font-bold uppercase truncate">{text || 'N/A'}</span>
    </div>
  );
}

export default function EventsPage() {
  return (
    <AuthGuard>
      <EventsContent />
    </AuthGuard>
  );
}