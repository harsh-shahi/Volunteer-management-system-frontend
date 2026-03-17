import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { HiEye, HiEyeOff, HiLightningBolt } from "react-icons/hi";
import { useAuth } from "~/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/", { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f0f2f5] dark:bg-[#0f1114] font-sans p-6 selection:bg-orange-500 selection:text-white">
      <div className="flex w-full max-w-5xl h-[720px] rounded-[50px] overflow-hidden shadow-[30px_30px_60px_#d1d9e6,-30px_-30px_60px_#ffffff] dark:shadow-[20px_20px_50px_#050607,-15px_-15px_50px_#1a1e24] bg-[#f0f2f5] dark:bg-[#121417] border border-white/10">
        
        {/* --- Left Panel: Glowing Branding --- */}
        <div className="hidden lg:flex w-[45%] bg-[#ff6b00] p-12 text-white relative flex-col justify-between overflow-hidden">
          {/* Animated Glow Orbs */}
          <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-white/20 rounded-full blur-[80px] animate-pulse" />
          <div className="absolute bottom-[20%] right-[-20%] w-80 h-80 bg-orange-300/30 rounded-full blur-[100px]" />
          
          <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-[#ff6b00] shadow-[0_0_20px_rgba(255,255,255,0.4),inset_2px_2px_4px_rgba(255,255,255,0.5)] flex items-center justify-center mb-10 transition-transform hover:scale-110 duration-500">
              <HiLightningBolt className="w-8 h-8 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
            </div>
            <h1 className="text-5xl font-black leading-none tracking-tighter">
              POWER <br /> THE MISSION.
            </h1>
            <p className="mt-6 text-orange-100 font-medium max-w-xs text-lg opacity-80">
              Step into the command center for high-impact logistics and community growth.
            </p>
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-4 py-3 px-4 bg-black/10 backdrop-blur-md rounded-2xl border border-white/10 w-fit shadow-inner">
              <div className="h-2 w-2 rounded-full bg-white animate-ping" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">System Online</span>
            </div>
          </div>
        </div>

        {/* --- Right Panel: Glowing Tactile Interface --- */}
        <div className="flex-1 flex flex-col justify-center px-12 lg:px-24">
          <div className="mb-12">
            <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter italic">LOGIN</h2>
            <div className="h-1.5 w-16 bg-[#ff6b00] mt-2 rounded-full shadow-[0_0_15px_#ff6b00]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Glowing Input 1 */}
            <div className="space-y-3 group">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2 group-focus-within:text-orange-500 transition-colors">
                Secure Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="operator@hub.com"
                className="w-full py-4 px-6 rounded-2xl bg-[#f0f2f5] dark:bg-[#121417] outline-none text-slate-800 dark:text-white shadow-[inset_8px_8px_16px_#ced1d6,inset_-8px_-8px_16px_#ffffff] dark:shadow-[inset_6px_6px_12px_#08090a,inset_-4px_-4px_12px_#1c2025] focus:shadow-[inset_2px_2px_5px_#ced1d6,inset_-2px_-2px_5px_#ffffff,0_0_15px_rgba(255,107,0,0.3)] focus:border-orange-500/50 border border-transparent transition-all font-bold placeholder:text-slate-400/30"
              />
            </div>

            {/* Glowing Input 2 */}
            <div className="space-y-3 group">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2 group-focus-within:text-orange-500 transition-colors">
                Access Key
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full py-4 px-6 rounded-2xl bg-[#f0f2f5] dark:bg-[#121417] outline-none text-slate-800 dark:text-white shadow-[inset_8px_8px_16px_#ced1d6,inset_-8px_-8px_16px_#ffffff] dark:shadow-[inset_6px_6px_12px_#08090a,inset_-4px_-4px_12px_#1c2025] focus:shadow-[inset_2px_2px_5px_#ced1d6,inset_-2px_-2px_5px_#ffffff,0_0_15px_rgba(255,107,0,0.3)] focus:border-orange-500/50 border border-transparent transition-all font-bold"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-orange-500 hover:drop-shadow-[0_0_8px_#ff6b00] transition-all"
                >
                  {showPassword ? <HiEyeOff size={22} /> : <HiEye size={22} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs font-black text-red-500 tracking-tighter px-2 uppercase italic drop-shadow-[0_0_5px_rgba(239,68,68,0.3)]">{error}</p>
            )}

            {/* Radiant Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-white bg-[#ff6b00] shadow-[0_10px_20px_rgba(255,107,0,0.4),10px_10px_20px_#ced1d6,-10px_-10px_20px_#ffffff] dark:shadow-[0_10px_25px_rgba(255,107,0,0.5),8px_8px_16px_#08090a,-4px_-4px_16px_#1c2025] active:shadow-[inset_6px_6px_12px_#d95b00,inset_-6px_-6px_12px_#ff7b00] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
              {loading ? (
                <div className="h-5 w-5 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <span className="flex items-center gap-2 drop-shadow-md">
                  Login <HiLightningBolt className="animate-bounce" />
                </span>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <Link 
              to="/register" 
              className="text-[10px] font-black text-slate-400 hover:text-orange-500 transition-all uppercase tracking-[0.2em] group"
            >
              Need Access? <span className="text-slate-300 dark:text-slate-600 group-hover:text-orange-400 transition-colors">— Register</span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Required CSS for Shimmer Animation */}
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}