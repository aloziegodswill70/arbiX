export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-4xl font-bold text-sky-400 text-center">Frequently Asked Questions</h1>
      
      <div>
        <h2 className="text-xl font-semibold text-sky-300">What is ArbiX?</h2>
        <p className="text-gray-300">
          ArbiX is an arbitrage tracking platform that monitors price differences 
          across multiple exchanges to help traders identify profit opportunities.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-sky-300">Is ArbiX free to use?</h2>
        <p className="text-gray-300">
          Yes, you can start with free access. Later we will add premium features 
          for professional traders.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-sky-300">Does ArbiX execute trades?</h2>
        <p className="text-gray-300">
          Currently, ArbiX simulates trades. In future updates, you’ll be able to 
          connect your wallet or exchange API for real execution.
        </p>
      </div>
    </div>
  );
}
