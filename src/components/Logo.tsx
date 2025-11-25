type LogoProps = {
  size?: "sm" | "md" | "lg";
  showFullName?: boolean;
  showSubtitle?: boolean;
  className?: string;
};

const Logo = ({
  size = "md",
  showFullName = true,
  showSubtitle = false,
  className = "",
}: LogoProps) => {
  const sizeClasses = {
    sm: {
      container: "h-8 w-8",
      text: "text-xs",
      title: "text-sm",
      subtitle: "text-[10px]",
      bars: "w-0.5",
      gap: "gap-0.5",
    },
    md: {
      container: "h-10 w-10",
      text: "text-sm",
      title: "text-base",
      subtitle: "text-[11px]",
      bars: "w-1",
      gap: "gap-1",
    },
    lg: {
      container: "h-12 w-12",
      text: "text-base",
      title: "text-lg",
      subtitle: "text-xs",
      bars: "w-1",
      gap: "gap-1",
    },
  };

  const sizes = sizeClasses[size];

  return (
    <div
      className={`flex items-center gap-3 group cursor-pointer ${className}`}
    >
      {/* Icon */}
      <div
        className={`inline-flex items-center justify-center ${sizes.container} rounded-xl bg-gradient-to-br from-sky-500/20 to-sky-600/20 border border-sky-500/40 shadow-lg shadow-sky-500/20 transition-all duration-300 group-hover:scale-105 group-hover:shadow-sky-500/30 group-hover:border-sky-500/60`}
      >
        <div className={`flex items-center ${sizes.gap}`}>
          {[1, 2, 3].map((item, index) => (
            <div
              key={item}
              className={`${sizes.bars} bg-gradient-to-b from-sky-400 to-sky-500 rounded-full transition-all duration-300 group-hover:from-sky-300 group-hover:to-sky-400`}
              style={{
                height:
                  size === "sm"
                    ? `${10 + index * 2}px`
                    : size === "md"
                    ? `${14 + index * 2}px`
                    : `${18 + index * 2}px`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Text */}
      {showFullName && (
        <div className="flex flex-col leading-tight">
          <span
            className={`${sizes.title} font-semibold text-lg text-slate-50 group-hover:text-sky-400 transition-colors`}
          >
            kanban
          </span>
          {showSubtitle && (
            <span className={`${sizes.subtitle} text-slate-400`}>
              Personal project manager
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Logo;
