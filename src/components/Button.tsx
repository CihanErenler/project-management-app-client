import React from "react";

type ButtonProps = {
  loading: boolean;
  disabled: boolean;
  children: React.ReactNode;
  loadingText?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

const Button = ({
  loading,
  disabled,
  children,
  loadingText = "Signing in...",
  className = "",
  type = "button",
  onClick,
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={`w-full inline-flex items-center disabled:opacity-60 disabled:bg-slate-400 disabled:cursor-not-allowed justify-center rounded-md bg-sky-500 text-slate-950 text-sm font-medium px-3 py-2.5 mt-1 hover:bg-sky-400 transition ${className}`}
    >
      {loading ? loadingText : children}
    </button>
  );
};

export default Button;
