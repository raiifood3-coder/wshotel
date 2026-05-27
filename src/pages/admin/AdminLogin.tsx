import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Lock, User, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useSiteContent } from "@/context/SiteContentContext";

export default function AdminLogin() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { loginAdmin } = useSiteContent();
  const [, navigate] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    const ok = await loginAdmin(user.trim(), pass.trim());
    if (ok) {
      navigate("/admin");
    } else {
      setError("Credenciais invalidas. Verifique login e senha.");
    }
    setLoading(false);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative"
      style={{ background: "linear-gradient(135deg, #1a1816 0%, #2c2a29 50%, #1a1816 100%)" }}
    >
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: "repeating-linear-gradient(45deg, #286B43 0, #286B43 1px, transparent 0, transparent 50%)", backgroundSize: "20px 20px" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md px-6"
      >
        <div
          className="rounded-2xl p-10"
          style={{
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(169,146,125,0.35)",
            boxShadow: "0 32px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(169,146,125,0.2)"
          }}
        >
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-5"
              style={{ background: "rgba(169,146,125,0.15)", border: "1px solid rgba(169,146,125,0.4)" }}>
              <Lock className="w-7 h-7" style={{ color: "#286B43" }} />
            </div>
            <h1 className="font-luxury text-3xl text-white mb-2">WS Hotel</h1>
            <p className="text-sm" style={{ color: "#286B43", letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "0.65rem" }}>
              Painel Administrativo
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs mb-2 font-medium" style={{ color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Login
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "rgba(169,146,125,0.6)" }} />
                <input
                  type="text"
                  value={user}
                  onChange={e => setUser(e.target.value)}
                  placeholder="wshotel"
                  autoComplete="username"
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-lg text-white text-sm outline-none transition-all"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(169,146,125,0.25)",
                  }}
                  onFocus={e => (e.target.style.borderColor = "#286B43")}
                  onBlur={e => (e.target.style.borderColor = "rgba(169,146,125,0.25)")}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs mb-2 font-medium" style={{ color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "rgba(169,146,125,0.6)" }} />
                <input
                  type={showPass ? "text" : "password"}
                  value={pass}
                  onChange={e => setPass(e.target.value)}
                  placeholder="••••••••••"
                  autoComplete="current-password"
                  required
                  className="w-full pl-11 pr-12 py-3 rounded-lg text-white text-sm outline-none transition-all"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(169,146,125,0.25)",
                  }}
                  onFocus={e => (e.target.style.borderColor = "#286B43")}
                  onBlur={e => (e.target.style.borderColor = "rgba(169,146,125,0.25)")}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 transition-opacity"
                  style={{ color: "#286B43" }}
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-center"
                style={{ color: "#ef4444" }}
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-lg flex items-center justify-center gap-2 text-sm font-semibold text-white transition-all mt-2"
              style={{
                background: loading ? "rgba(169,146,125,0.5)" : "linear-gradient(135deg, #286B43, #634933)",
                border: "1px solid rgba(169,146,125,0.3)",
                cursor: loading ? "not-allowed" : "pointer"
              }}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Entrar no Painel
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs mt-8" style={{ color: "rgba(255,255,255,0.2)" }}>
            Acesso restrito a administradores
          </p>
        </div>
      </motion.div>
    </div>
  );
}
