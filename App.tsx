
import React, { useState, useEffect, useMemo } from 'react';
import { 
  MatchSelection, 
  MarketType, 
  OptimizationStrategy 
} from './types';
import { optimizeBetSlip } from './geminiService';

// --- Components ---

const Header: React.FC<{ isPremium: boolean; onOpenSubscription: () => void }> = ({ isPremium, onOpenSubscription }) => (
  <header className="bg-[#1a1a1a] text-white p-3 shadow-md sticky top-0 z-50">
    <div className="max-w-6xl mx-auto flex justify-between items-center">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#E41E26] flex items-center justify-center rounded-md">
            <i className="fa-solid fa-bolt text-white"></i>
          </div>
          <span className="font-black text-xl tracking-tighter">SPORTY<span className="text-[#E41E26]">AI</span></span>
        </div>
        <nav className="hidden md:flex gap-4 text-sm font-bold uppercase">
          <a href="#" className="hover:text-[#E41E26] transition-colors">Sports</a>
          <a href="#" className="hover:text-[#E41E26] transition-colors">Live</a>
          <button onClick={onOpenSubscription} className="hover:text-[#E41E26] transition-colors uppercase">Pricing</button>
        </nav>
      </div>
      <div className="flex items-center gap-4">
        {isPremium ? (
          <div className="flex items-center gap-2 bg-[#FFD700]/10 border border-[#FFD700]/30 px-3 py-1 rounded-full">
            <i className="fa-solid fa-crown text-[#FFD700] text-xs"></i>
            <span className="text-[10px] font-black text-[#FFD700] uppercase">Premium User</span>
          </div>
        ) : (
          <button 
            onClick={onOpenSubscription}
            className="text-[10px] font-black text-[#FFD700] border border-[#FFD700] px-3 py-1 rounded-full hover:bg-[#FFD700] hover:text-black transition-all uppercase"
          >
            Upgrade to Pro
          </button>
        )}
        <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center cursor-pointer overflow-hidden border border-gray-600">
          <i className="fa-solid fa-user text-xs"></i>
        </div>
      </div>
    </div>
  </header>
);

const Footer: React.FC = () => (
  <footer className="bg-[#1a1a1a] text-gray-400 py-10 px-4 mt-auto border-t border-gray-800">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h3 className="text-white font-bold mb-4">About SportyAI</h3>
        <p className="text-sm">We provide advanced betting tools and AI-driven insights to help you manage your booking codes efficiently.</p>
      </div>
      <div>
        <h3 className="text-white font-bold mb-4">Support</h3>
        <ul className="text-sm space-y-2">
          <li><a href="#" className="hover:text-white">FAQ</a></li>
          <li><a href="#" className="hover:text-white">Contact Us</a></li>
          <li><a href="#" className="hover:text-white">Responsible Gambling</a></li>
        </ul>
      </div>
      <div>
        <h3 className="text-white font-bold mb-4">Quick Links</h3>
        <ul className="text-sm space-y-2">
          <li><a href="#" className="hover:text-white">Live Scores</a></li>
          <li><a href="#" className="hover:text-white">Promotions</a></li>
          <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
        </ul>
      </div>
      <div>
        <h3 className="text-white font-bold mb-4">Socials</h3>
        <div className="flex gap-4">
          <i className="fa-brands fa-facebook text-xl hover:text-white cursor-pointer"></i>
          <i className="fa-brands fa-twitter text-xl hover:text-white cursor-pointer"></i>
          <i className="fa-brands fa-instagram text-xl hover:text-white cursor-pointer"></i>
        </div>
      </div>
    </div>
  </footer>
);

const WinningTicket: React.FC = () => {
  const teams = ["Real Madrid", "Man City", "Arsenal", "Liverpool", "Bayern", "Barca", "Inter", "PSG", "Chelsea", "Milan"];
  const leagues = ["Premier League", "La Liga", "Serie A", "Champions League"];
  
  const ticketData = useMemo(() => {
    const numMatches = 4;
    const selections = Array.from({ length: numMatches }).map((_, i) => {
      const h = teams[Math.floor(Math.random() * teams.length)];
      let a = teams[Math.floor(Math.random() * teams.length)];
      while(a === h) a = teams[Math.floor(Math.random() * teams.length)];
      return {
        id: i,
        home: h,
        away: a,
        market: "1X2",
        pick: Math.random() > 0.5 ? "Home" : "Away",
        odds: (1.2 + Math.random() * 0.8).toFixed(2),
        league: leagues[Math.floor(Math.random() * leagues.length)]
      };
    });

    const totalOdds = selections.reduce((acc, curr) => acc * parseFloat(curr.odds), 1);
    const stake = Math.floor(Math.random() * 10) * 100 + 500;
    const winnings = (totalOdds * stake).toLocaleString(undefined, { maximumFractionDigits: 0 });
    const code = "WIN" + Math.random().toString(36).substring(2, 8).toUpperCase();

    return { selections, totalOdds: totalOdds.toFixed(2), stake, winnings, code };
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100">
      <div className="bg-[#008945] text-white px-4 py-2 flex justify-between items-center">
        <span className="text-[10px] font-black uppercase tracking-widest">Winning Ticket</span>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <span className="text-[10px] font-bold">LIVE WIN</span>
        </div>
      </div>
      <div className="p-4 bg-gray-50/50">
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Code: {ticketData.code}</span>
          <span className="bg-[#008945] text-[10px] px-2 py-0.5 rounded text-white font-black animate-pulse">WON</span>
        </div>
        <div className="space-y-3">
          {ticketData.selections.map((s) => (
            <div key={s.id} className="border-l-2 border-[#008945] pl-3 py-1">
              <div className="flex justify-between text-[10px] text-gray-400 font-bold mb-0.5">
                <span>{s.league}</span>
                <i className="fa-solid fa-circle-check text-[#008945]"></i>
              </div>
              <p className="text-xs font-bold truncate">{s.home} vs {s.away}</p>
              <div className="flex justify-between items-center mt-1">
                <span className="text-[10px] font-black text-[#008945]">{s.pick}</span>
                <span className="text-[10px] font-bold">{s.odds}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 pt-4 border-t border-dashed border-gray-300">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-400">Total Odds:</span>
            <span className="font-bold">{ticketData.totalOdds}</span>
          </div>
          <div className="flex justify-between text-xs mb-3">
            <span className="text-gray-400">Stake:</span>
            <span className="font-bold">₦{ticketData.stake.toLocaleString()}</span>
          </div>
          <div className="bg-[#008945]/5 p-3 rounded-md flex justify-between items-center border border-[#008945]/10">
            <span className="text-[10px] font-black text-[#008945] uppercase">Total Payout</span>
            <span className="text-lg font-black text-[#008945]">₦{ticketData.winnings}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

const MOCK_MATCHES: MatchSelection[] = [
  { id: '1', homeTeam: 'Arsenal', awayTeam: 'Liverpool', league: 'Premier League', market: MarketType.GG_NG, selection: 'GG', odds: 1.65, startTime: 'Today 17:30' },
  { id: '2', homeTeam: 'Real Madrid', awayTeam: 'Barcelona', league: 'La Liga', market: MarketType.OVER_UNDER, selection: 'Over 2.5', odds: 1.55, startTime: 'Today 20:00' },
  { id: '3', homeTeam: 'Bayern Munich', awayTeam: 'Dortmund', league: 'Bundesliga', market: MarketType.W1X2, selection: 'Home', odds: 1.42, startTime: 'Today 18:30' },
];

export default function App() {
  const [bookingCode, setBookingCode] = useState('');
  const [currentSlip, setCurrentSlip] = useState<MatchSelection[]>([]);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [strategy, setStrategy] = useState<OptimizationStrategy>(OptimizationStrategy.BALANCED);
  const [message, setMessage] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [usageCount, setUsageCount] = useState(0);
  const [checkoutStep, setCheckoutStep] = useState<'plans' | 'payment' | 'success'>('plans');
  const [selectedPlanPrice, setSelectedPlanPrice] = useState('0');

  const MAX_FREE_EDITS = 3;

  const handleFetchCode = () => {
    if (!bookingCode.trim()) {
      setMessage('Please enter a valid booking code');
      return;
    }
    setMessage('Fetching code ' + bookingCode + '...');
    setTimeout(() => {
      setCurrentSlip([...MOCK_MATCHES]);
      setMessage('');
    }, 800);
  };

  const handleOptimize = async () => {
    if (currentSlip.length === 0) return;

    if (!isPremium && usageCount >= MAX_FREE_EDITS) {
      setCheckoutStep('plans');
      setShowSubscriptionModal(true);
      return;
    }

    if (!isPremium && strategy === OptimizationStrategy.AGGRESSIVE) {
      setCheckoutStep('plans');
      setShowSubscriptionModal(true);
      return;
    }

    setIsOptimizing(true);
    setMessage('AI is editing your slip...');
    try {
      const optimized = await optimizeBetSlip(currentSlip, strategy);
      setCurrentSlip(optimized);
      setUsageCount(prev => prev + 1);
      setMessage('Booking code optimized successfully!');
    } catch (err) {
      setMessage('Error optimizing code. Please try again.');
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleSubscribe = (price: string) => {
    setSelectedPlanPrice(price);
    setCheckoutStep('payment');
  };

  const processPayment = () => {
    setCheckoutStep('success');
    setTimeout(() => {
      setIsPremium(true);
      setShowSubscriptionModal(false);
      setCheckoutStep('plans');
    }, 2500);
  };

  const calculateTotalOdds = (selections: MatchSelection[]) => {
    return selections.reduce((acc, curr) => acc * curr.odds, 1).toFixed(2);
  };

  const removeSelection = (id: string) => {
    setCurrentSlip(prev => prev.filter(m => m.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header isPremium={isPremium} onOpenSubscription={() => setShowSubscriptionModal(true)} />
      
      <main className="flex-grow">
        <div className="bg-[#1a1a1a] text-white py-12 px-4 relative overflow-hidden">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 z-10 relative">
            <div className="max-w-lg">
              <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                AUTO-EDIT <br />
                <span className="text-[#E41E26]">BOOKING CODES</span>
              </h1>
              <p className="text-gray-400 text-lg mb-6">
                Turn your regular slips into winners with our AI-powered booking code editor.
              </p>
              
              <div className="bg-white rounded-md p-1 flex shadow-xl max-w-md">
                <input 
                  type="text" 
                  value={bookingCode}
                  onChange={(e) => setBookingCode(e.target.value)}
                  placeholder="Enter Booking Code (e.g. BC123XYZ)"
                  className="flex-grow px-4 py-3 text-black outline-none font-bold uppercase placeholder:capitalize placeholder:font-normal"
                />
                <button 
                  onClick={handleFetchCode}
                  className="bg-[#E41E26] hover:bg-red-700 text-white px-6 py-3 rounded-sm font-bold transition-all uppercase"
                >
                  Load
                </button>
              </div>
              {message && <p className="mt-2 text-[#E41E26] font-medium">{message}</p>}

              <div className="mt-8 flex gap-4 text-xs">
                <div className="flex items-center gap-2 text-gray-500">
                  <i className="fa-solid fa-check text-green-500"></i>
                  <span>Unlimited Edits (Premium)</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <i className="fa-solid fa-check text-green-500"></i>
                  <span>Value Optimization</span>
                </div>
              </div>
            </div>
            
            <div className="bg-[#242424] border border-gray-700 p-6 rounded-lg shadow-2xl w-full md:w-80">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold uppercase text-gray-500 tracking-widest">Active Slip</span>
                <span className="bg-[#E41E26] text-[10px] px-2 py-0.5 rounded text-white font-bold">{currentSlip.length} EVENTS</span>
              </div>
              <div className="space-y-4 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                {currentSlip.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <i className="fa-solid fa-ticket text-3xl mb-2 opacity-20"></i>
                    <p className="text-xs">No code loaded</p>
                  </div>
                ) : (
                  currentSlip.map((match) => (
                    <div key={match.id} className="border-b border-gray-700 pb-3 flex justify-between items-start group">
                      <div>
                        <p className="text-[10px] text-gray-500 font-bold uppercase">{match.league}</p>
                        <p className="text-xs font-bold">{match.homeTeam} vs {match.awayTeam}</p>
                        <p className="text-xs text-[#E41E26] mt-1">{match.market}: {match.selection}</p>
                      </div>
                      <div className="text-right flex flex-col items-end">
                        <span className="text-sm font-black text-white">{match.odds.toFixed(2)}</span>
                        <button 
                          onClick={() => removeSelection(match.id)}
                          className="text-gray-600 hover:text-red-500 transition-colors text-xs"
                        >
                          <i className="fa-solid fa-xmark"></i>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              {currentSlip.length > 0 && (
                <div className="mt-6 pt-4 border-t border-gray-700">
                  <div className="flex justify-between items-end">
                    <span className="text-xs text-gray-400 font-bold uppercase">Total Odds</span>
                    <span className="text-2xl font-black text-[#E41E26]">{calculateTotalOdds(currentSlip)}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* AI Control Section */}
        {currentSlip.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 py-12">
            {!isPremium && (
              <div className="mb-8 bg-[#E41E26] text-white p-4 rounded-lg flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <i className="fa-solid fa-crown text-xl text-[#FFD700]"></i>
                  </div>
                  <div>
                    <h3 className="font-bold">UPGRADE FOR UNLIMITED EDITS</h3>
                    <p className="text-sm opacity-80">You have used {usageCount}/{MAX_FREE_EDITS} of your free daily edits.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowSubscriptionModal(true)}
                  className="bg-white text-[#E41E26] px-6 py-2 rounded font-black text-sm uppercase hover:bg-gray-100 transition-all"
                >
                  Go Premium
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h2 className="text-xl font-black mb-6 flex items-center gap-2">
                    <i className="fa-solid fa-wand-magic-sparkles text-[#E41E26]"></i>
                    EDITING STRATEGY
                  </h2>
                  
                  <div className="space-y-3">
                    {Object.values(OptimizationStrategy).map((strat) => {
                      const isLocked = !isPremium && strat === OptimizationStrategy.AGGRESSIVE;
                      return (
                        <button
                          key={strat}
                          onClick={() => setStrategy(strat)}
                          className={`w-full text-left p-4 rounded border-2 transition-all flex items-center justify-between relative overflow-hidden ${
                            strategy === strat 
                              ? 'border-[#E41E26] bg-red-50 text-[#E41E26]' 
                              : 'border-gray-100 bg-gray-50 hover:border-gray-200'
                          } ${isLocked ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-sm uppercase">{strat}</p>
                              {isLocked && <i className="fa-solid fa-lock text-[10px] text-gray-400"></i>}
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              {strat === OptimizationStrategy.SAFE ? 'Maximized winning probability' : 
                               strat === OptimizationStrategy.BALANCED ? 'Perfect risk/reward ratio' : 
                               'Hunting for undervalued outcomes'}
                            </p>
                          </div>
                          {strategy === strat && !isLocked && <i className="fa-solid fa-circle-check"></i>}
                          {isLocked && <span className="absolute top-0 right-0 bg-[#FFD700] text-[8px] font-black text-black px-2 py-0.5 rounded-bl">PRO</span>}
                        </button>
                      );
                    })}
                  </div>

                  <button 
                    onClick={handleOptimize}
                    disabled={isOptimizing}
                    className="w-full mt-8 bg-[#1a1a1a] text-white py-4 rounded font-bold uppercase hover:bg-black transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isOptimizing ? (
                      <>
                        <i className="fa-solid fa-circle-notch fa-spin"></i>
                        AI Working...
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-bolt-lightning text-yellow-400"></i>
                        Optimize My Slip
                      </>
                    )}
                  </button>
                </div>

                {/* Sidebar Winning Ticket */}
                <WinningTicket />
              </div>

              <div className="lg:col-span-2">
                <div className="bg-white p-6 rounded-lg shadow-sm h-full">
                  <div className="flex justify-between items-center mb-8 pb-4 border-b">
                    <h2 className="text-xl font-black">EDITED MATCH SELECTIONS</h2>
                    <div className="flex gap-2">
                      <button className="text-xs font-bold uppercase text-gray-400 hover:text-black transition-colors px-3 py-1 border border-gray-200 rounded">Export PDF</button>
                      <button className="text-xs font-bold uppercase text-white bg-green-600 hover:bg-green-700 transition-colors px-3 py-1 rounded">Generate Code</button>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {currentSlip.map((match) => (
                      <div key={match.id} className="relative group bg-gray-50 p-5 rounded-lg border border-transparent hover:border-red-100 hover:bg-white hover:shadow-md transition-all">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex-grow">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-[10px] font-black bg-gray-200 px-2 py-0.5 rounded uppercase tracking-wider">{match.league}</span>
                              <span className="text-[10px] text-gray-500 font-bold">{match.startTime}</span>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="text-lg font-bold flex flex-col md:flex-row md:items-center md:gap-4">
                                <span>{match.homeTeam}</span>
                                <span className="text-gray-300 hidden md:inline">vs</span>
                                <span>{match.awayTeam}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-4 bg-white p-3 rounded-md border border-gray-100">
                            <div className="text-left border-r border-gray-100 pr-4">
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Market</p>
                              <p className="text-xs font-bold">{match.market}</p>
                            </div>
                            <div className="text-left border-r border-gray-100 pr-4">
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Selection</p>
                              <p className="text-sm font-black text-[#E41E26]">{match.selection}</p>
                            </div>
                            <div className="text-right min-w-[60px]">
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Odds</p>
                              <p className="text-lg font-black">{match.odds.toFixed(2)}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {currentSlip.length === 0 && (
                    <div className="text-center py-20 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                      <i className="fa-solid fa-magnifying-glass-chart text-5xl text-gray-200 mb-4"></i>
                      <p className="text-gray-400 font-medium">Load a booking code to see the edited slip here</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />

      {/* Subscription Modal */}
      {showSubscriptionModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex flex-col md:flex-row h-full">
              {/* Left Side Info */}
              <div className="bg-[#1a1a1a] text-white p-8 md:w-1/3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-8">
                    <div className="w-8 h-8 bg-[#E41E26] flex items-center justify-center rounded-md">
                      <i className="fa-solid fa-bolt text-white text-xs"></i>
                    </div>
                    <span className="font-black text-xl tracking-tighter uppercase">Sporty<span className="text-[#E41E26]">AI</span></span>
                  </div>
                  <h2 className="text-3xl font-black mb-6 leading-tight uppercase">Unlock Your Full Winning Potential</h2>
                  <ul className="space-y-4 text-gray-400">
                    <li className="flex items-center gap-3">
                      <i className="fa-solid fa-circle-check text-green-500"></i>
                      <span>Unlimited daily edits</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <i className="fa-solid fa-circle-check text-green-500"></i>
                      <span>All strategy modes unlocked</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <i className="fa-solid fa-circle-check text-green-500"></i>
                      <span>High-Value AI Insights</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <i className="fa-solid fa-circle-check text-green-500"></i>
                      <span>Ad-free experience</span>
                    </li>
                  </ul>
                </div>
                <button 
                  onClick={() => setShowSubscriptionModal(false)}
                  className="text-xs text-gray-500 hover:text-white mt-12 underline transition-all"
                >
                  Close & continue limited
                </button>
              </div>

              {/* Right Side Checkout */}
              <div className="p-8 md:w-2/3">
                {checkoutStep === 'plans' && (
                  <div>
                    <h3 className="text-2xl font-black mb-8 text-center uppercase tracking-tighter">Select Your Plan</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="border-2 border-gray-100 p-6 rounded-xl hover:border-gray-200 transition-all group">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-black text-lg uppercase">Monthly</h4>
                            <p className="text-gray-400 text-xs uppercase">Pay as you go</p>
                          </div>
                        </div>
                        <p className="text-3xl font-black mb-6">₦5,000<span className="text-xs text-gray-400 uppercase">/mo</span></p>
                        <button 
                          onClick={() => handleSubscribe('5,000')}
                          className="w-full py-3 bg-gray-100 hover:bg-gray-200 rounded-lg font-bold text-sm transition-all uppercase"
                        >
                          Select Plan
                        </button>
                      </div>

                      <div className="border-2 border-[#E41E26] p-6 rounded-xl relative shadow-lg group transform hover:scale-[1.02] transition-all">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#E41E26] text-white text-[10px] font-black px-4 py-1 rounded-full uppercase">Best Value</div>
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-black text-lg uppercase">6 Months</h4>
                            <p className="text-gray-400 text-xs uppercase">Semi-Annual Access</p>
                          </div>
                          <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-[10px] font-bold uppercase text-nowrap">Save ₦5,000</span>
                        </div>
                        <p className="text-3xl font-black mb-6">₦25,000<span className="text-xs text-gray-400 uppercase">/6mo</span></p>
                        <button 
                          onClick={() => handleSubscribe('25,000')}
                          className="w-full py-3 bg-[#E41E26] hover:bg-red-700 text-white rounded-lg font-bold text-sm transition-all uppercase shadow-md shadow-red-200"
                        >
                          Select Plan
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {checkoutStep === 'payment' && (
                  <div className="animate-in slide-in-from-right duration-300">
                    <button onClick={() => setCheckoutStep('plans')} className="text-xs font-bold text-gray-400 mb-4 hover:text-black">
                      <i className="fa-solid fa-chevron-left mr-2"></i> Back to plans
                    </button>
                    <h3 className="text-2xl font-black mb-8 uppercase tracking-tighter">Secure Checkout</h3>
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="flex-grow">
                          <label className="text-[10px] font-bold text-gray-400 uppercase">Card Number</label>
                          <div className="border rounded-lg p-3 mt-1 flex items-center">
                            <i className="fa-regular fa-credit-card text-gray-400 mr-3"></i>
                            <input type="text" placeholder="**** **** **** ****" className="w-full outline-none" />
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-bold text-gray-400 uppercase">Expiry Date</label>
                          <input type="text" placeholder="MM / YY" className="w-full border rounded-lg p-3 mt-1 outline-none" />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-gray-400 uppercase">CVV</label>
                          <input type="text" placeholder="123" className="w-full border rounded-lg p-3 mt-1 outline-none" />
                        </div>
                      </div>
                      <div className="pt-8">
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-gray-500 uppercase">Subtotal</span>
                          <span className="font-bold">₦{selectedPlanPrice}</span>
                        </div>
                        <div className="flex justify-between mb-6">
                          <span className="text-sm text-gray-500 uppercase">Processing Fee</span>
                          <span className="font-bold">₦0.00</span>
                        </div>
                        <button 
                          onClick={processPayment}
                          className="w-full py-4 bg-[#E41E26] text-white rounded-xl font-black uppercase text-lg shadow-xl hover:bg-red-700 transition-all"
                        >
                          Confirm & Pay ₦{selectedPlanPrice}
                        </button>
                        <p className="text-[10px] text-gray-400 text-center mt-4 uppercase">
                          <i className="fa-solid fa-lock mr-2"></i> Secure SSL Encrypted Payment
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {checkoutStep === 'success' && (
                  <div className="flex flex-col items-center justify-center py-20 animate-in fade-in zoom-in duration-500">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                      <i className="fa-solid fa-check text-4xl"></i>
                    </div>
                    <h3 className="text-3xl font-black mb-2 uppercase tracking-tighter text-center">Payment Successful!</h3>
                    <p className="text-gray-500 text-center mb-8">Welcome to SportyAI Premium. Your account has been upgraded successfully.</p>
                    <p className="text-sm font-bold text-[#E41E26] animate-pulse uppercase">Activating Premium Status...</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Loading Overlay */}
      {isOptimizing && (
        <div className="fixed inset-0 bg-[#1a1a1a]/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center text-white">
          <div className="relative w-24 h-24 mb-6">
            <div className="absolute inset-0 border-4 border-[#E41E26]/20 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-t-[#E41E26] rounded-full animate-spin"></div>
            <i className="fa-solid fa-robot absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl"></i>
          </div>
          <h3 className="text-2xl font-black mb-2 animate-pulse uppercase tracking-tighter">Thinking...</h3>
          <p className="text-gray-400 text-sm max-w-xs text-center">Gemini is analyzing thousands of matches to find the best possible outcome for your slip.</p>
        </div>
      )}
    </div>
  );
}
