import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { HiEye, HiEyeOff, HiLightningBolt, HiShieldCheck, HiUserGroup, HiTrendingUp } from "react-icons/hi";
import { registerApi } from "~/services/auth";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      await registerApi({
        username: form.username,
        email: form.email,
        password: form.password,
        phoneNumber: form.phoneNumber,
      });
      navigate("/login?registered=true");
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f0f2f5] dark:bg-[#0f1114] font-sans p-6 selection:bg-orange-500 selection:text-white">
      <div className="flex w-full max-w-6xl h-[850px] rounded-[50px] overflow-hidden shadow-[30px_30px_60px_#d1d9e6,-30px_-30px_60px_#ffffff] dark:shadow-[20px_20px_50px_#050607,-15px_-15px_50px_#1a1e24] bg-[#f0f2f5] dark:bg-[#121417] border border-white/10">
        
        {/* --- Left Panel: Branding & Features --- */}
        <div className="hidden lg:flex lg:w-[40%] bg-[#ff6b00] p-12 text-white relative flex-col justify-between overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-white/20 rounded-full blur-[80px] animate-pulse" />
          
          <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-[#ff6b00] shadow-[0_0_20px_rgba(255,255,255,0.4),inset_2px_2px_4px_rgba(255,255,255,0.5)] flex items-center justify-center mb-10">
              <HiLightningBolt className="w-8 h-8 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
            </div>
            <h1 className="text-4xl font-black leading-tight tracking-tighter mb-6 uppercase italic">
              Join the VMS
            </h1>
            
            <div className="space-y-6">
              <FeatureItem icon={<HiUserGroup />} text="Connect with events" />
              <FeatureItem icon={<HiShieldCheck />} text="Secure hour tracking & logs" />
              <FeatureItem icon={<HiTrendingUp />} text="Help your community" />
            </div>
          </div>

          <div className="relative z-10">
            <div className="py-3 px-4 bg-black/10 backdrop-blur-md rounded-2xl border border-white/10 w-fit">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">v2.0 Network Ready</span>
            </div>
          </div>
        </div>

        {/* --- Right Panel: Form --- */}
        <div className="flex-1 flex flex-col justify-center px-8 lg:px-20 overflow-y-auto custom-scrollbar">
          <div className="mb-8">
            <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter italic uppercase">Register</h2>
            <div className="h-1.5 w-16 bg-[#ff6b00] mt-2 rounded-full shadow-[0_0_15px_#ff6b00]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <SkeuoInput 
                label="Username" 
                id="username" 
                type="text" 
                value={form.username} 
                onChange={(v) => update("username", v)} 
                placeholder="john_doe"
              />
              <SkeuoInput 
                label="Phone Number" 
                id="phone" 
                type="tel" 
                value={form.phoneNumber} 
                onChange={(v) => update("phoneNumber", v)} 
                placeholder="1234567890"
              />
            </div>

            <SkeuoInput 
              label="Secure Email" 
              id="email" 
              type="email" 
              value={form.email} 
              onChange={(v) => update("email", v)} 
              placeholder="operator@hub.com"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2 group">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2 group-focus-within:text-orange-500 transition-colors">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={form.password}
                    onChange={(e) => update("password", e.target.value)}
                    placeholder="••••••••"
                    className="w-full py-3.5 px-6 rounded-2xl bg-[#f0f2f5] dark:bg-[#121417] outline-none text-slate-800 dark:text-white shadow-[inset_6px_6px_12px_#ced1d6,inset_-6px_-6px_12px_#ffffff] dark:shadow-[inset_4px_4px_8px_#08090a,inset_-4px_-4px_8px_#1c2025] focus:shadow-[inset_2px_2px_5px_#ced1d6,inset_-2px_-2px_5px_#ffffff,0_0_15px_rgba(255,107,0,0.2)] transition-all font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-orange-500 transition-all"
                  >
                    {showPassword ? <HiEyeOff size={20} /> : <HiEye size={20} />}
                  </button>
                </div>
              </div>

              <SkeuoInput 
                label="Confirm Key" 
                id="confirmPassword" 
                type={showPassword ? "text" : "password"} 
                value={form.confirmPassword} 
                onChange={(v) => update("confirmPassword", v)} 
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="text-[10px] font-black text-red-500 uppercase italic tracking-widest animate-pulse">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 mt-4 rounded-2xl font-black uppercase tracking-[0.2em] text-white bg-[#ff6b00] shadow-[0_10px_20px_rgba(255,107,0,0.4),8px_8px_16px_#ced1d6,-8px_-8px_16px_#ffffff] dark:shadow-[0_10px_25px_rgba(255,107,0,0.5),8px_8px_16px_#08090a,-4px_-4px_16px_#1c2025] active:shadow-[inset_6px_6px_12px_#d95b00,inset_-6px_-6px_12px_#ff7b00] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
              {loading ? (
                <div className="h-5 w-5 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <span className="flex items-center gap-2">Signup <HiLightningBolt className="animate-bounce" /></span>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link to="/login" className="text-[10px] font-black text-slate-400 hover:text-orange-500 transition-all uppercase tracking-[0.3em]">
              Already Authorized? <span className="text-slate-900 dark:text-white underline decoration-[#ff6b00] underline-offset-4 decoration-2">Sign In</span>
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer { 100% { transform: translateX(100%); } }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #ff6b00; border-radius: 10px; }
      `}</style>
    </div>
  );
}

// Reusable Skeuomorphic Input Component
function SkeuoInput({ label, id, type, value, onChange, placeholder }: any) {
  return (
    <div className="space-y-2 group w-full">
      <label htmlFor={id} className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2 group-focus-within:text-orange-500 transition-colors">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full py-3.5 px-6 rounded-2xl bg-[#f0f2f5] dark:bg-[#121417] outline-none text-slate-800 dark:text-white shadow-[inset_6px_6px_12px_#ced1d6,inset_-6px_-6px_12px_#ffffff] dark:shadow-[inset_4px_4px_8px_#08090a,inset_-4px_-4px_8px_#1c2025] focus:shadow-[inset_2px_2px_5px_#ced1d6,inset_-2px_-2px_5px_#ffffff,0_0_15px_rgba(255,107,0,0.2)] transition-all font-bold placeholder:text-slate-400/30"
      />
    </div>
  );
}

function FeatureItem({ icon, text }: { icon: any, text: string }) {
  return (
    <div className="flex items-center gap-4 group">
      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-xl shadow-inner group-hover:bg-white/20 transition-all">
        {icon}
      </div>
      <span className="text-sm font-bold tracking-tight opacity-90">{text}</span>
    </div>
  );
}