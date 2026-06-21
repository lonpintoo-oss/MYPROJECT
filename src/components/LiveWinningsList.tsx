import { useState, useEffect } from 'react';
import { Trophy, Coins, Sparkles, UserCheck } from 'lucide-react';
import { LiveWinning } from '../types';
import { MOCK_WINNINGS } from '../data';

export default function LiveWinningsList() {
  const [winnings, setWinnings] = useState<LiveWinning[]>(MOCK_WINNINGS);
  const [jackpot, setJackpot] = useState(128450920.50);

  // Tick the cumulative Cosmic Jackpot up
  useEffect(() => {
    const timer = setInterval(() => {
      setJackpot((prev) => prev + (Math.random() * 45 + 5));
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  // Periodically insert a randomized live win to simulate action
  useEffect(() => {
    const games = ['Star Slots', 'Stardust Baccarat', 'Cosmic Quantum Roulette', 'Deep Orbit Blackjack', 'Divine Helios', 'GalaxyDivine Bonanza'];
    const users = ['vip_th***', 'luxe_sa***', 'player_k***', 'boss_gal***', 'star_sp***', 'fortune_***', 'gemini_***', 'rich_pl***'];

    const interval = setInterval(() => {
      const randomUser = users[Math.floor(Math.random() * users.length)];
      const randomGame = games[Math.floor(Math.random() * games.length)];
      // High-end win amounts (thousands or tens of thousands)
      const randomAmount = Math.floor(Math.random() * 85000) + 4000;
      
      const newWin: LiveWinning = {
        id: `win-generated-${Date.now()}`,
        username: randomUser,
        amount: randomAmount,
        gameName: randomGame,
        timestamp: 'เมื่อสักครู่'
      };

      setWinnings((prev) => [newWin, ...prev.slice(0, 5)]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex flex-col gap-6" id="live-winnings">
      {/* Huge Galaxy Jackpot Counter Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-gold-500/25 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_25px_rgba(229,169,59,0.15)] rounded-none">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 galaxy-overlay opacity-30 pointer-events-none"></div>
        {/* Animated ambient gold border pulse */}
        <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-gold-300 to-gold-600"></div>

        <div className="relative z-10 flex items-center gap-4">
          <div className="w-12 h-12 bg-gold-950/80 border border-gold-500/40 rounded-full flex items-center justify-center animate-pulse-slow">
            <Trophy className="w-6 h-6 text-gold-400" />
          </div>
          <div className="text-left">
            <h3 className="text-white font-display font-black text-lg md:text-xl tracking-widest uppercase">
              GRAND LUXE JACKPOT
            </h3>
            <p className="text-gold-400 text-xs font-mono tracking-wider">
              รางวัลแจ็กพอตดาวเคราะห์ใหญ่สะสมเรียลไทม์
            </p>
          </div>
        </div>

        {/* Jackpot Price Box */}
        <div className="relative z-10 flex flex-col items-center md:items-end">
          <span className="font-mono text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-wider flex items-center gap-2">
            <span className="gold-text-gradient">
              ฿{jackpot.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </span>
          <div className="flex items-center gap-1.5 text-xs text-white/50 mt-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-mono text-[10px] uppercase font-bold text-gray-400">
              UPDATE LIVE ● AUTO PAYOUTS CONNECTED
            </span>
          </div>
        </div>
      </div>

      {/* Grid containing list and quick stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table of Live Big Payouts */}
        <div className="lg:col-span-2 glass-panel p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h4 className="text-gold-300 font-display font-semibold text-sm tracking-widest flex items-center gap-2 uppercase">
              <Sparkles className="w-4 h-4 text-gold-400 animate-pulse" />
              LIVE REAL-TIME WINNERS (ผู้ชนะล่าสุด)
            </h4>
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-mono rounded-sm font-bold uppercase">
              ONLINE FEED
            </span>
          </div>

          <div className="flex flex-col gap-2.5 max-h-[350px] overflow-y-auto pr-1">
            {winnings.map((win) => (
              <div
                key={win.id}
                className="flex items-center justify-between p-3.5 bg-white/[0.02] border border-white/5 hover:border-gold-500/20 hover:bg-white/[0.04] transition-all duration-300 rounded-none group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-xs text-gold-400 group-hover:border-gold-500 duration-300 font-mono">
                    <UserCheck className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-white font-mono">{win.username}</p>
                    <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                      ในเกม <span className="text-gold-400 underline decoration-gold-500/30">{win.gameName}</span>
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm font-bold text-gold-300 font-mono flex items-center gap-1 justify-end group-hover:scale-105 duration-200">
                    <Coins className="w-3.5 h-3.5 text-gold-400" />
                    +฿{win.amount.toLocaleString()}
                  </p>
                  <p className="text-[9px] text-gray-500 font-mono mt-0.5 uppercase">
                    {win.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Casino Integrity Badges */}
        <div className="glass-panel p-5 flex flex-col gap-4 justify-between">
          <div className="border-b border-white/5 pb-4 text-left">
            <h4 className="text-white font-display font-semibold text-sm tracking-widest uppercase">
              มาตรฐานระดับกาแล็กซี
            </h4>
            <p className="text-gray-400 text-xs mt-1">
              ลิขสิทธิ์ความปลอดภัยสูงสุด ตรวจสอบได้รอบจักรวาล
            </p>
          </div>

          {/* Core Info list */}
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="p-1.5 bg-gold-950/30 border border-gold-500/20 text-gold-400 rounded-sm">
                <Trophy className="w-4 h-4" />
              </div>
              <div className="text-left">
                <h5 className="text-xs font-bold text-white uppercase tracking-wider">ระบบความปลอดภัย SSL 256-Bit</h5>
                <p className="text-[11px] text-gray-400 mt-1">
                  รักษาความปลอดภัยของบัญชี ข้อมูลผู้เล่น และประวัติการเดิมพันสูงสุดระดับแบงกิ้ง
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-1.5 bg-gold-950/30 border border-gold-500/20 text-gold-400 rounded-sm">
                <Coins className="w-4 h-4" />
              </div>
              <div className="text-left">
                <h5 className="text-xs font-bold text-white uppercase tracking-wider">ฝาก-ถอนออโต้ 10 วินาที</h5>
                <p className="text-[11px] text-gray-400 mt-1">
                  ทำรายการเงินสดรวดเร็วอัจฉริยะแบบไร้รอยต่อ ไม่มีขั้นต่ำ ถอนได้สูงสุด 5 ล้านต่อวัน
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-1.5 bg-gold-950/30 border border-gold-500/20 text-gold-400 rounded-sm">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-left">
                <h5 className="text-xs font-bold text-white uppercase tracking-wider">ผู้ให้บริการที่จดทะเบียนถูกต้อง</h5>
                <p className="text-[11px] text-gray-400 mt-1">
                  ได้รับใบรับรองมาตรฐานการเปิดคาสิโนออนไลน์อย่างถูกสิทธิ์ โดยศูนย์ตรวจสอบสากล
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-black/60 border border-white/5 p-3 text-center">
            <p className="text-[10px] tracking-wide font-mono text-gold-400">
              ID LICENSE: #GLX-2026-VIP
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
