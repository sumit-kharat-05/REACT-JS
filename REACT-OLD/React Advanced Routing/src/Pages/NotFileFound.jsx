import { Link, useLocation, useNavigate } from "react-router-dom";

const css = `
  .nf-dot { offset-path: path("M10 60 C 70 0, 130 110, 190 50"); animation: nf-travel 3s ease-in infinite; }
  .nf-digit { animation: nf-float 3s ease-in-out infinite; }
  @keyframes nf-travel {
    0%   { offset-distance: 0%;   transform: translateY(0);    opacity: 0; }
    10%  { opacity: 1; }
    70%  { offset-distance: 100%; transform: translateY(0);    opacity: 1; }
    100% { offset-distance: 100%; transform: translateY(60px); opacity: 0; }
  }
  @keyframes nf-float { 50% { transform: translateY(-14px); } }
  @media (prefers-reduced-motion: reduce) {
    .nf-dot, .nf-digit { animation: none; }
  }
`;

export default function NotFound() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-indigo-950 px-6 text-center text-white">
      <style>{css}</style>

      <h1 className="flex gap-2 text-8xl sm:text-9xl font-black" aria-label="404">
        {["4", "0", "4"].map((digit, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`nf-digit ${i === 1 ? "text-amber-300" : ""}`}
            style={{ animationDelay: `${i * 0.2}s` }}
          >
            {digit}
          </span>
        ))}
      </h1>

      {/* A route that stops halfway: the dot travels it and falls off */}
      <svg viewBox="0 0 300 130" className="w-72 overflow-visible" aria-hidden="true">
        <path d="M10 60 C 70 0, 130 110, 190 50" fill="none" stroke="#818cf8" strokeWidth="4" strokeDasharray="10 8" />
        <circle className="nf-dot" r="8" fill="#fcd34d" />
        <circle cx="280" cy="50" r="10" fill="none" stroke="#818cf8" strokeWidth="4" />
      </svg>

      <h2 className="text-2xl font-bold">Page not found</h2>
      <p className="max-w-md text-indigo-200 break-all">
        No route matches <code className="text-amber-300">{pathname}</code>
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/" className="rounded-full bg-amber-300 px-6 py-3 font-semibold text-indigo-950 transition hover:scale-105">
          Go to home
        </Link>
        <button onClick={() => navigate(-1)} className="rounded-full border border-indigo-400 px-6 py-3 font-semibold transition hover:bg-indigo-900">
          Go back
        </button>
      </div>
    </main>
  );
}