import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";

export default function Navbar({ to, tab }: { to: string; tab?: string }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (navRef.current) {
      const rect = navRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  const actionLabel = to === "home" ? "Back Home" : "Admin Panel";
  const actionHref = to === "home" ? "/" : "/admin";

  return (
    <nav className="w-full px-3 pt-4 sm:px-4">
      <div
        ref={navRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className={`relative mx-auto w-full max-w-6xl overflow-hidden border border-white/10 bg-[#161B22]/40 backdrop-blur-md transition-all duration-300 ${
          tab
            ? "rounded-[28px] px-4 py-4 sm:px-5"
            : "rounded-full px-4 py-3 sm:px-6"
        }`}
        style={{
          boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.4)",
        }}
      >
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-500"
          style={{
            opacity: isHovering ? 1 : 0,
            background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(29, 78, 216, 0.15), transparent 70%)`,
          }}
        />

        <div className="relative flex items-start justify-between gap-3 sm:items-center">
          <Link
            to="/"
            className="min-w-0 flex flex-1 items-center gap-3 sm:flex-none"
          >
            <img
              src="/cropped-eurobot_round_color-300x300.png"
              alt="Eurobot Logo"
              className="h-10 w-10 shrink-0 sm:h-11 sm:w-11"
            />

            <div className="min-w-0">
              <span className="block text-lg font-bold leading-tight tracking-tight text-white sm:text-xl">
                Eurobot
              </span>
              <span className="block text-lg font-bold leading-tight tracking-tight text-white sm:text-xl">
                Algeria
              </span>
            </div>
          </Link>

          <Link to={actionHref} className="shrink-0">
            <Button
              variant="outlined"
              size="small"
              sx={{
                minWidth: 0,
                px: { xs: 1.5, sm: 2 },
                py: 0.9,
                borderRadius: "12px",
                whiteSpace: "nowrap",
              }}
            >
              {actionLabel}
            </Button>
          </Link>
        </div>

        {tab && (
          <div className="relative mt-4 flex justify-center sm:mt-0 sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
            <div className="inline-flex w-full max-w-xs items-center justify-center rounded-full border border-white/10 bg-white/5 p-1 sm:w-auto">
              <Link to="/admin/teams" className="flex-1 sm:flex-none">
                <span
                  className={`block rounded-full px-4 py-2 text-center text-sm font-medium transition-all ${
                    tab === "teams"
                      ? "bg-blue-500 text-white"
                      : "text-[#B6C2D1] hover:text-white"
                  }`}
                >
                  Teams
                </span>
              </Link>

              <Link to="/admin/matches" className="flex-1 sm:flex-none">
                <span
                  className={`block rounded-full px-4 py-2 text-center text-sm font-medium transition-all ${
                    tab === "matches"
                      ? "bg-blue-500 text-white"
                      : "text-[#B6C2D1] hover:text-white"
                  }`}
                >
                  Matches
                </span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
