import { useEffect, useState } from "react";
import anime from "animejs";
import { TrendingUp, TrendingDown, Wallet, BarChart3 } from "lucide-react";

export default function Home() {
  const [metrics, setMetrics] = useState({ pnl: 0, balance: 0 });
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    anime({
      targets: ".fade-in",
      opacity: [0, 1],
      translateY: [20, 0],
      easing: "easeOutExpo",
      duration: 800,
      delay: anime.stagger(100),
    });

    // === CHANGE HERE ===
    // fetch metrics and trades with your API
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <h1 className="text-4xl font-bold text-center mb-8 fade-in">
        Lighter Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="fade-in p-6 bg-gray-800/60 rounded-2xl shadow-xl backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="text-lg font-medium">Balance</span>
            <Wallet className="w-6 h-6 text-indigo-400" />
          </div>
          <p className="text-2xl font-bold mt-4">${"{metrics.balance}"}</p>
        </div>

        <div className="fade-in p-6 bg-gray-800/60 rounded-2xl shadow-xl backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="text-lg font-medium">P/L</span>
            {metrics.pnl >= 0 ? (
              <TrendingUp className="w-6 h-6 text-green-400" />
            ) : (
              <TrendingDown className="w-6 h-6 text-red-400" />
            )}
          </div>
          <p
            className={`text-2xl font-bold mt-4 ${
              metrics.pnl >= 0 ? "text-green-400" : "text-red-400"
            }`}
          >
            ${"{metrics.pnl}"}
          </p>
        </div>

        <div className="fade-in p-6 bg-gray-800/60 rounded-2xl shadow-xl backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="text-lg font-medium">Trades</span>
            <BarChart3 className="w-6 h-6 text-yellow-400" />
          </div>
          <p className="text-2xl font-bold mt-4">{trades.length}</p>
        </div>
      </div>

      <div className="fade-in bg-gray-800/60 rounded-2xl shadow-xl p-6 backdrop-blur">
        <h2 className="text-2xl font-semibold mb-4">Recent Trades</h2>
        <table className="w-full text-left">
          <thead>
            <tr>
              <th className="pb-2">Pair</th>
              <th className="pb-2">Side</th>
              <th className="pb-2">P/L</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((t, i) => (
              <tr key={i}>
                <td>{t.pair}</td>
                <td>{t.side}</td>
                <td className={t.pnl >= 0 ? "text-green-400" : "text-red-400"}>
                  {t.pnl}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}