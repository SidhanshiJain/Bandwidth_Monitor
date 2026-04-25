const Navbar = ({ toggleDark }) => {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 
    bg-white/70 dark:bg-white/10 backdrop-blur-xl
    px-8 py-3 rounded-full border border-gray-200 dark:border-white/20
    flex gap-6 items-center z-50 shadow-lg">

      <span className="font-bold text-lg bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
        🌐 Bandwidth Pro
      </span>

      <button
        onClick={toggleDark}
        className="hover:scale-110 transition"
      >
        🌙 / ☀️
      </button>
    </div>
  );
};

export default Navbar;