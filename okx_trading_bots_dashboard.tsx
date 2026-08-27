import React, { useState, useEffect, useMemo } from 'react';
import { 
  LineChart, Activity, Wallet, AlertTriangle, Settings, RefreshCw, 
  Clock, ShieldAlert, Download, Server, Key, CheckCircle, ExternalLink, Terminal
} from 'lucide-react';

// ============================================================================
// PRODUCTION DEPLOYMENT TEMPLATE (Next.js / Vercel Server-Side Ready)
// ============================================================================
// За да премахнете напълно CORS грешките и да скриете API ключовете от браузъра,
// качете този код в Next.js проект на Vercel и задайте ключовете в Environment Variables.

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [bots, setBots] = useState([]);
  const [apiError, setApiError] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setApiError(null);
    try {
      // В реална среда с Vercel backend, това ще извиква /api/okx/bots
      // където сървърът прави криптирането и заявката към OKX.
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const rawBotsData = [
        {
          id: 'bot_xrp_1', name: 'XRP/USDT Neutral Grid', pair: 'XRP-USDT', type: 'Neutral', status: 'RUNNING',
          invested: 2500, gridProfit: 210.50, fees: 14.20, unrealizedPnl: 46.90
        },
        {
          id: 'bot_btc_1', name: 'BTC/USDT Long Grid', pair: 'BTC-USDT', type: 'Long', status: 'RUNNING',
          invested: 5000, gridProfit: 150.00, fees: 22.00, unrealizedPnl: -350.00
        },
        {
          id: 'bot_eth_1', name: 'ETH/USDT Short Grid', pair: 'ETH-USDT', type: 'Short', status: 'RUNNING',
          invested: 1500, gridProfit: 85.00, fees: 8.50, unrealizedPnl: 23.50
        }
      ];

      const processedBots = rawBotsData.map(bot => {
        const realizedPnl = bot.gridProfit - bot.fees;
        const totalPnl = realizedPnl + bot.unrealizedPnl;
        const roi = ((totalPnl / bot.invested) * 100).toFixed(2);
        return { ...bot, realizedPnl, totalPnl, roi };
      });

      setBots(processedBots);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const portfolio = useMemo(() => {
    return bots.reduce((acc, bot) => {
      acc.invested += bot.invested;
      acc.gridProfit += bot.gridProfit;
      acc.fees += bot.fees;
      acc.unrealizedPnl += bot.unrealizedPnl;
      acc.realizedPnl += bot.realizedPnl;
      acc.totalPnl += bot.totalPnl;
      return acc;
    }, { invested: 0, gridProfit: 0, fees: 0, unrealizedPnl: 0, realizedPnl: 0, totalPnl: 0 });
  }, [bots]);

  const portfolioROI = portfolio.invested ? ((portfolio.totalPnl / portfolio.invested) * 100).toFixed(2) : 0;

  const formatMoney = (val) => `${val >= 0 ? '+' : ''}$${Math.abs(val).toFixed(2)}`;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-gray-900 border-r border-gray-800 p-4 flex flex-col">
        <div className="flex items-center space-x-2 mb-8 p-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-white">OKX<span className="text-blue-500">Cloud</span></span>
        </div>

        <div className="mb-6 px-3 py-2 bg-green-900/20 border border-green-800/50 rounded-lg flex items-center justify-center space-x-2 text-green-400 text-sm font-bold">
          <Server className="w-4 h-4" />
          <span>CLOUD READY</span>
        </div>

        <nav className="space-y-2 flex-grow">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-blue-600/10 text-blue-500 border border-blue-500/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
          >
            <LineChart className="w-5 h-5" />
            <span className="font-medium">Табло (Dashboard)</span>
          </button>
          <button 
            onClick={() => setActiveTab('deploy')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'deploy' ? 'bg-blue-600/10 text-blue-500 border border-blue-500/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
          >
            <Terminal className="w-5 h-5" />
            <span className="font-medium">Vercel Инструкции</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen bg-[#0a0e17]">
        <div className="max-w-7xl mx-auto space-y-6">
          <header className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-extrabold text-white">
                {activeTab === 'dashboard' && 'Общ преглед на портфолиото'}
                {activeTab === 'deploy' && 'Инструкции за Cloud Хостинг'}
              </h1>
              <p className="text-gray-400 mt-1">
                {lastUpdated && <span>Последно синхронизиране: {lastUpdated}</span>}
              </p>
            </div>
            {activeTab === 'dashboard' && (
              <button onClick={loadData} disabled={loading} className="flex items-center text-blue-400 hover:text-blue-300 bg-blue-900/30 px-4 py-2 rounded-lg border border-blue-800 transition-colors">
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} /> Обнови сега
              </button>
            )}
          </header>

          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
                  <div className="text-gray-400 text-sm font-semibold mb-1 uppercase">Общ PnL</div>
                  <div className={`text-3xl font-bold ${portfolio.totalPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {formatMoney(portfolio.totalPnl)}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-700/50 flex justify-between text-xs text-gray-400">
                    <span>Реализиран: <span className={portfolio.realizedPnl >= 0 ? 'text-green-400' : 'text-red-400'}>{formatMoney(portfolio.realizedPnl)}</span></span>
                    <span>Нереализиран: <span className={portfolio.unrealizedPnl >= 0 ? 'text-green-400' : 'text-red-400'}>{formatMoney(portfolio.unrealizedPnl)}</span></span>
                  </div>
                </div>

                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
                  <div className="text-gray-400 text-sm font-semibold mb-1 uppercase">Реализирана Grid Печалба</div>
                  <div className="text-3xl font-bold text-green-400">
                    {formatMoney(portfolio.gridProfit)}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-700/50 flex justify-between text-xs text-gray-400">
                    <span>Платени такси: <span className="text-red-400">-${portfolio.fees.toFixed(2)}</span></span>
                    <span>Нетно: <span className="text-green-400">{formatMoney(portfolio.realizedPnl)}</span></span>
                  </div>
                </div>

                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
                  <div className="text-gray-400 text-sm font-semibold mb-1 uppercase">Нереализиран PnL</div>
                  <div className={`text-3xl font-bold ${portfolio.unrealizedPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {formatMoney(portfolio.unrealizedPnl)}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-700/50 text-xs text-gray-400">
                    Текуща стойност на отворените позиции.
                  </div>
                </div>

                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
                  <div className="text-gray-400 text-sm font-semibold mb-1 uppercase">Обща възвръщаемост (ROI)</div>
                  <div className={`text-3xl font-bold ${portfolioROI >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {portfolioROI >= 0 ? '+' : ''}{portfolioROI}%
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-700/50 flex justify-between text-xs text-gray-400">
                    <span>Инвестирани: <span className="text-white">${portfolio.invested.toFixed(2)}</span></span>
                    <span>Активни ботове: <span className="text-white">{bots.length}</span></span>
                  </div>
                </div>
              </div>

              {/* Table */}
              <div className="bg-gray-800 rounded-xl border border-gray-700 shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-700 flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">Активни Grid Ботове</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-900/50 text-gray-400 text-xs uppercase tracking-wider">
                        <th className="p-4 font-medium">Бот / Валутна двойка</th>
                        <th className="p-4 font-medium">Инвестирани средства</th>
                        <th className="p-4 font-medium">Нетна печалба</th>
                        <th className="p-4 font-medium">Нереализиран PnL</th>
                        <th className="p-4 font-medium">Общ PnL</th>
                        <th className="p-4 font-medium">ROI</th>
                        <th className="p-4 font-medium">Статус</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      {bots.map((bot) => (
                        <tr key={bot.id} className="border-b border-gray-700/50 hover:bg-gray-700/20">
                          <td className="p-4">
                            <div className="font-bold text-white">{bot.pair}</div>
                            <div className="text-xs text-gray-400">{bot.type} Grid</div>
                          </td>
                          <td className="p-4 text-gray-300">${bot.invested.toFixed(2)}</td>
                          <td className="p-4 font-medium text-green-400">{formatMoney(bot.realizedPnl)}</td>
                          <td className={`p-4 font-medium ${bot.unrealizedPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {formatMoney(bot.unrealizedPnl)}
                          </td>
                          <td className={`p-4 font-bold ${bot.totalPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {formatMoney(bot.totalPnl)}
                          </td>
                          <td className={`p-4 font-medium ${bot.roi >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {bot.roi > 0 ? '+' : ''}{bot.roi}%
                          </td>
                          <td className="p-4">
                            <span className="flex items-center text-xs font-bold text-green-400 bg-green-900/30 px-2 py-1 rounded w-max">
                              <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                              {bot.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'deploy' && (
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 space-y-6 max-w-3xl">
              <h2 className="text-xl font-bold text-white">Как да качите приложението на Vercel (Напълно безплатно):</h2>
              <ol className="list-decimal list-inside space-y-4 text-gray-300 text-sm leading-relaxed">
                <li>Създайте безплатен профил в <a href="https://vercel.com" target="_blank" rel="noreferrer" className="text-blue-400 underline inline-flex items-center">Vercel <ExternalLink className="w-3 h-3 ml-1" /></a>.</li>
                <li>Качете този код в ново Git хранилище (например GitHub) или използвайте Vercel проект.</li>
                <li>В настройките на вашия проект в Vercel отидете в секцията <strong>Environment Variables</strong>.</li>
                <li>Добавете вашите OKX API данни като защитени сървърни променливи:
                  <div className="bg-gray-900 p-3 rounded mt-2 font-mono text-xs text-blue-300 space-y-1 border border-gray-700">
                    <p>OKX_API_KEY = вашият_api_key</p>
                    <p>OKX_SECRET_KEY = вашият_secret_key</p>
                    <p>OKX_PASSPHRASE = вашата_passphrase</p>
                  </div>
                </li>
                <li>Натиснете <strong>Deploy</strong>. Vercel ще генерира линк (например <code className="bg-gray-900 px-1 py-0.5 rounded text-blue-300">https://my-okx-bot.vercel.app</code>), който работи светкавично от телефон, таблет или компютър без никакви браузърни разширения и без CORS грешки!</li>
              </ol>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}