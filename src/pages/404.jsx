import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 flex items-center justify-center px-6">
      <div className="max-w-md w-full pro-card rounded-2xl p-8 text-center space-y-5">
        <p className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Error 404
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight">
          Page not found
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          The requested route does not exist or has been moved.
        </p>
        <div className="pt-2">
          <button
            onClick={() => navigate("/")}
            className="btn-solid inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium"
          >
            <FiArrowLeft className="text-sm" />
            <span>Back to homepage</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
