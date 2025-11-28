import React from "react";
import { Logo, Button } from "../components";
import { Mail, Lock, AlertCircle, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import { toast } from "sonner";

export default function LoginPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);

  const navigate = useNavigate();
  const { handleLogin, handleSetLoginError, loginError } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    handleSetLoginError(null);

    if (!email.trim() || !password.trim()) {
      handleSetLoginError("Please enter both email and password.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await handleLogin(email, password);

      if (response.success) {
        toast.success("Welcome back!");
        navigate("/app");
      }
    } catch (err) {
      console.error(err);
      handleSetLoginError("Failed to log in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Ambient background gradients */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <Logo
            size="lg"
            showFullName
            showSubtitle
            className="justify-center mb-4"
          />
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            Welcome back
          </h1>
          <p className="text-sm text-slate-400">
            Sign in to manage your projects, roadmap and board
          </p>
        </div>

        {/* Login Card */}
        <div className="relative rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 to-slate-950/80 shadow-2xl shadow-slate-950/60 backdrop-blur-sm p-6">
          {/* Inner glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/5 via-transparent to-transparent" />

          <div className="relative">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-300"
                >
                  Email address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-500" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 pl-10 pr-3 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all [&:-webkit-autofill]:bg-slate-950 [&:-webkit-autofill]:text-slate-50 [&:-webkit-autofill]:[-webkit-text-fill-color:rgb(248_250_252)] [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0_100px_rgb(2_6_23)_inset]"
                    placeholder="you@cihanapps.dev"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      handleSetLoginError(null);
                    }}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-slate-300"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    className="text-xs text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-slate-500" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 pl-10 pr-20 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all [&:-webkit-autofill]:bg-slate-950 [&:-webkit-autofill]:text-slate-50 [&:-webkit-autofill]:[-webkit-text-fill-color:rgb(248_250_252)] [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0_100px_rgb(2_6_23)_inset]"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      handleSetLoginError(null);
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-400 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {loginError && (
                <div className="rounded-lg border border-red-500/60 bg-red-500/10 px-4 py-3 flex items-start gap-3">
                  <AlertCircle className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-200">{loginError}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!email.trim() || !password.trim() || isSubmitting}
                className="group w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-sm font-semibold px-4 py-3 hover:from-sky-400 hover:to-sky-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-500/30 hover:shadow-sky-500/40 hover:scale-[1.02] disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Demo Account Info */}
            <div className="mt-6 rounded-lg bg-slate-800/40 border border-slate-700/50 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-2 w-2 rounded-full bg-emerald-400"></div>
                <span className="text-xs font-semibold text-slate-300">
                  Demo Account
                </span>
              </div>
              <div className="space-y-1 text-xs font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Email:</span>
                  <span className="text-slate-300">demo@cihanapps.dev</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Password:</span>
                  <span className="text-slate-300">demo1234</span>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-slate-900 px-3 text-slate-500">
                  Don't have an account?
                </span>
              </div>
            </div>

            {/* Sign Up Link */}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/50 hover:bg-slate-900 text-slate-300 hover:text-slate-100 text-sm font-medium px-4 py-2.5 transition-all hover:border-slate-600"
            >
              Create new account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
