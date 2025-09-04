export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 text-gray-400 text-center p-4 text-sm">
      <p>© {new Date().getFullYear()} <span className="text-sky-400 font-semibold">ArbiX</span>. All rights reserved.</p>
      <p className="mt-1">
        Built by:<span className="text-sky-400">Dr. Godswill Alozie</span><span className="text-sky-400"></span>.
      </p>
    </footer>
  );
}
