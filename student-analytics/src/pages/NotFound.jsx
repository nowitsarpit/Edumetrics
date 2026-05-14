import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="
      relative
      min-h-screen
      flex flex-col items-center justify-center
      bg-gradient-to-br
      from-[#0b1120]
      via-[#0f172a]
      to-[#1e293b]
      text-white
      overflow-hidden
    ">

      {/* Glow Effects */}
      <div className="absolute top-[-150px] right-[-150px] w-[400px] h-[400px] bg-indigo-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-150px] left-[-150px] w-[400px] h-[400px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="relative text-center px-6">

        {/* 404 Title */}
        <h1 className="
          text-7xl md:text-8xl font-bold
          bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400
          bg-clip-text text-transparent
          drop-shadow-[0_0_20px_rgba(99,102,241,0.3)]
        ">
          404
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg text-slate-400">
          The page you're looking for doesn't exist.
        </p>

        {/* Button */}
        <button
          onClick={() => navigate("/")}
          className="
            mt-10
            px-8 py-3
            rounded-xl
            font-medium
            bg-gradient-to-r
            from-indigo-500
            to-cyan-500
            hover:from-indigo-400
            hover:to-cyan-400
            transition-all duration-300
            shadow-lg
            hover:shadow-indigo-500/40
          "
        >
          Back to Dashboard
        </button>

      </div>
    </div>
  );
}
