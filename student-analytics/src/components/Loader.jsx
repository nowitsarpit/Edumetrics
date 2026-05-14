export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0f172a]">
      
      <div className="relative flex items-center justify-center">
        
        {/* Glow Effect */}
        <div className="absolute w-20 h-20 bg-indigo-500 opacity-20 blur-2xl rounded-full animate-pulse"></div>

        {/* Spinner */}
        <div className="w-14 h-14 border-4 border-transparent border-t-indigo-500 border-r-cyan-400 rounded-full animate-spin"></div>

      </div>

    </div>
  );
}
