export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-4xl font-bold text-sky-400 text-center">Terms & Conditions</h1>
      <p className="text-gray-300">
        By using ArbiX, you agree to the following terms and conditions:
      </p>
      <ul className="list-disc list-inside text-gray-400 space-y-2">
        <li>ArbiX provides data for informational purposes only.</li>
        <li>We do not guarantee profits or market accuracy at all times.</li>
        <li>You are responsible for your own trading decisions.</li>
        <li>By using our platform, you accept the risks associated with cryptocurrency trading.</li>
      </ul>
    </div>
  );
}
