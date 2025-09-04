export default function HomePage() {
  return (
    <div className="text-center flex flex-col items-center justify-center min-h-[70vh] space-y-6">
      <h1 className="text-4xl md:text-6xl font-extrabold text-sky-400">
        Welcome to ArbiX
      </h1>
      <p className="max-w-xl text-gray-300 text-lg">
        Track cryptocurrency and dollar arbitrage opportunities across multiple
        markets. Stay ahead, trade smarter, and maximize profits.
      </p>
      <a
        href="/dashboard"
        className="px-6 py-3 bg-sky-500 text-black font-semibold rounded-xl shadow hover:bg-sky-400 transition"
      >
        Launch Dashboard
      </a>
    </div>
  );
}
