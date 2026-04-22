import {
  FiCalendar,
  FiMapPin,
  FiArrowRight,
  FiBarChart2,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";

export default function MainSection() {
  return (
    <section className="flex flex-1 items-center px-4 pt-6 pb-10 md:px-8 md:pt-8 md:pb-12">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
          <div className="flex flex-col justify-center space-y-7">
            <div className="w-fit rounded-full border border-amber-500/40 bg-amber-500/10 px-3.5 py-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-amber-400">
                Robotics Competition
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="max-w-xl text-4xl font-bold leading-[0.95] text-white sm:text-5xl md:text-6xl">
                Eurobot Algeria
              </h1>
            </div>

            <p className="max-w-2xl text-base leading-8 text-[#B6C2D1] sm:text-lg">
              Eurobot is an international robotics competition where student
              teams design, build, and program fully autonomous robots for
              yearly changing challenges on a dedicated arena.
            </p>

            <div className="flex flex-col gap-4 text-sm text-[#D3DCE6] sm:text-[15px]">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500/10 ring-1 ring-blue-500/20">
                  <FiMapPin className="h-4.5 w-4.5 text-blue-400" />
                </div>
                <span>USDB University Auditorium</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500/10 ring-1 ring-blue-500/20">
                  <FiCalendar className="h-4.5 w-4.5 text-blue-400" />
                </div>
                <span>April 6, 2026</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
              <Link to="/leaderboard">
                <Button
                  variant="contained"
                  endIcon={<FiBarChart2 />}
                  sx={{
                    px: 2.5,
                    py: 1.2,
                    borderRadius: "12px",
                    textTransform: "none",
                    fontWeight: 600,
                    boxShadow: "none",
                  }}
                >
                  View Leaderboard
                </Button>
              </Link>

              <Link to="/matches">
                <Button
                  variant="outlined"
                  endIcon={<FiArrowRight />}
                  sx={{
                    px: 2.5,
                    py: 1.2,
                    borderRadius: "12px",
                    textTransform: "none",
                    fontWeight: 600,
                  }}
                >
                  See Matches
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-end">
            <img
              src="/Robotics-rafiki.png"
              alt=""
              className="w-full max-w-[300px] sm:max-w-[360px] md:max-w-[440px] lg:max-w-[520px] translate-y-1 md:translate-y-3"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
