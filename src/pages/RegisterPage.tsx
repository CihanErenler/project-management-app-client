import React from "react";
import { Logo } from "../components";
import {
  Mail,
  Lock,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router";

type SignupPageProps = {
  onSignupSuccess?: () => void;
  onGoToLogin?: () => void;
};

export default function RegisterPage({
  onSignupSuccess,
  onGoToLogin,
}: SignupPageProps) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

  const { handleRegister, handleSetRegisterError, registerError } = useAuth();
  const navigate = useNavigate();

  // Password strength checker
  const getPasswordStrength = (pwd: string) => {
    if (pwd.length === 0) return { level: 0, label: "", color: "" };
    if (pwd.length < 6)
      return { level: 1, label: "Weak", color: "text-red-400" };
    if (pwd.length < 10)
      return { level: 2, label: "Fair", color: "text-amber-400" };
    return { level: 3, label: "Strong", color: "text-emerald-400" };
  };

  const passwordStrength = getPasswordStrength(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    handleSetRegisterError(null);

    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      handleSetRegisterError("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      handleSetRegisterError("Passwords do not match.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await handleRegister(email, password);

      if (response.success) {
        navigate("/login");
      }

      onSignupSuccess?.();
    } catch (err) {
      console.error(err);
      handleSetRegisterError("Failed to create account. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Ambient background gradients */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl" />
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
            Create your account
          </h1>
          <p className="text-sm text-slate-400">
            Start organizing your personal projects and roadmap
          </p>
        </div>

        {/* Signup Card */}
        <div className="relative rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 to-slate-950/80 shadow-2xl shadow-slate-950/60 backdrop-blur-sm p-6">
          {/* Inner glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent" />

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
                    className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 pl-10 pr-3 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all [&:-webkit-autofill]:bg-slate-950 [&:-webkit-autofill]:text-slate-50 [&:-webkit-autofill]:[-webkit-text-fill-color:rgb(248_250_252)] [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0_100px_rgb(2_6_23)_inset]"
                    placeholder="you@cihanapps.dev"
                    value={email}
                    onChange={(e) => {
                      registerError && handleSetRegisterError(null);
                      setEmail(e.target.value);
                      handleSetRegisterError(null);
                    }}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-300"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-slate-500" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 pl-10 pr-20 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all [&:-webkit-autofill]:bg-slate-950 [&:-webkit-autofill]:text-slate-50 [&:-webkit-autofill]:[-webkit-text-fill-color:rgb(248_250_252)] [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0_100px_rgb(2_6_23)_inset]"
                    placeholder="Create a strong password"
                    value={password}
                    onChange={(e) => {
                      registerError && handleSetRegisterError(null);
                      setPassword(e.target.value);
                      handleSetRegisterError(null);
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
                {password.length > 0 && (
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          passwordStrength.level === 1
                            ? "bg-red-500 w-1/3"
                            : passwordStrength.level === 2
                            ? "bg-amber-500 w-2/3"
                            : "bg-emerald-500 w-full"
                        }`}
                      />
                    </div>
                    <span
                      className={`text-xs font-medium ${passwordStrength.color}`}
                    >
                      {passwordStrength.label}
                    </span>
                  </div>
                )}
              </div>

              {/* Confirm Password Field */}
              <div className="space-y-2">
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-slate-300"
                >
                  Confirm password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-slate-500" />
                  </div>
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    className={`w-full rounded-lg bg-slate-950/80 border pl-10 pr-20 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all [&:-webkit-autofill]:bg-slate-950 [&:-webkit-autofill]:text-slate-50 [&:-webkit-autofill]:[-webkit-text-fill-color:rgb(248_250_252)] [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0_100px_rgb(2_6_23)_inset] ${
                      confirmPassword && password !== confirmPassword
                        ? "border-red-500/50 focus:ring-red-500/50 focus:border-red-500"
                        : "border-slate-700/80 focus:ring-emerald-500/50 focus:border-emerald-500"
                    }`}
                    placeholder="Re-enter your password"
                    value={confirmPassword}
                    onChange={(e) => {
                      registerError && handleSetRegisterError(null);
                      setConfirmPassword(e.target.value);
                      handleSetRegisterError(null);
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-400 hover:text-slate-300 transition-colors"
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
                {confirmPassword && password === confirmPassword && (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Passwords match</span>
                  </div>
                )}
                {confirmPassword && password !== confirmPassword && (
                  <div className="flex items-center gap-1.5 text-xs text-red-400">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Passwords don't match</span>
                  </div>
                )}
              </div>

              {/* Error Message */}
              {registerError && (
                <div className="rounded-lg border border-red-500/60 bg-red-500/10 px-4 py-3 flex items-start gap-3">
                  <AlertCircle className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-200">{registerError}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={
                  !email.trim() ||
                  !password.trim() ||
                  !confirmPassword.trim() ||
                  password !== confirmPassword ||
                  isSubmitting
                }
                className="group w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-sm font-semibold px-4 py-3 hover:from-emerald-400 hover:to-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 hover:scale-[1.02] disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Terms */}
            <p className="mt-4 text-xs text-center text-slate-500">
              By creating an account, you agree to our{" "}
              <button className="text-sky-400 hover:text-sky-300 underline">
                Terms of Service
              </button>{" "}
              and{" "}
              <button className="text-sky-400 hover:text-sky-300 underline">
                Privacy Policy
              </button>
            </p>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-slate-900 px-3 text-slate-500">
                  Already have an account?
                </span>
              </div>
            </div>

            {/* Login Link */}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/50 hover:bg-slate-900 text-slate-300 hover:text-slate-100 text-sm font-medium px-4 py-2.5 transition-all hover:border-slate-600"
            >
              Sign in instead
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
