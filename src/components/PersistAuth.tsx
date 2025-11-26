import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import { getFromLocalStorage } from "../utils/localStorage";
import Logo from "./Logo";
import { Outlet, useLocation, useNavigate } from "react-router";

const PersistAuth = () => {
  const [loading, setLoading] = useState(true);

  const { user, handleCheckAuth } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const init = async () => {
    const token = getFromLocalStorage("accessToken");

    if (token) {
      setLoading(true);
      const response = await handleCheckAuth(token);
      setLoading(false);

      if (response.success) {
        const currentPath = location.pathname;
        const publicPaths = ["/", "/login", "/register"];

        // If coming from public pages, navigate to /app
        if (publicPaths.includes(currentPath)) {
          navigate("/app");
        }
        // Otherwise, stay on the current page (they came from a protected route)
      }
    } else {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      init();
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center relative overflow-hidden">
        {/* Ambient background gradients */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
        </div>

        {/* Loading content */}
        <div className="flex flex-col items-center gap-6">
          <Logo size="lg" showFullName className="justify-center" />

          {/* Spinner */}
          <div className="relative">
            <div className="h-12 w-12 rounded-full border-4 border-slate-800"></div>
            <div className="absolute inset-0 h-12 w-12 rounded-full border-4 border-sky-500 border-t-transparent animate-spin"></div>
          </div>

          <p className="text-sm text-slate-400 animate-pulse">
            Authenticating...
          </p>
        </div>
      </div>
    );
  }

  return <Outlet />;
};

export default PersistAuth;
