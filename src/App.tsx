import { useState, useEffect, FormEvent } from 'react';
import { 
  Crown, Sparkles, Flame, Coins, Trophy, 
  HelpCircle, Copy, Check, MessageSquare, Send,
  Play, Eye, Clock, User, Calendar, ShieldCheck, 
  ChevronRight, ArrowRight, Star, Heart, RefreshCw, X,
  Gift, FileText, Phone
} from 'lucide-react';
import { Page, Promotion, Game, Article } from './types';
import { PROMOTIONS, GAMES, ARTICLES } from './data';
import Header from './components/Header';
import PromotionsSlider from './components/PromotionsSlider';
import GameCard from './components/GameCard';
import LiveWinningsList from './components/LiveWinningsList';
import Footer from './components/Footer';
import ShootingStars from './components/ShootingStars';

export default function App() {
  // Navigation & View states
  const [currentPage, setCurrentPage] = useState<Page>('HOME');
  
  // Game filtering
  const [selectedGameType, setSelectedGameType] = useState<string>('ALL');
  const [gameSearch, setGameSearch] = useState<string>('');
  
  // Modals & Details states
  const [activePromoDetail, setActivePromoDetail] = useState<Promotion | null>(null);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [activeDemoGame, setActiveDemoGame] = useState<Game | null>(null);
  
  // Simulation Wallet & Membership details
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true); // starts logged in with a demo VIP account for instant wow factor
  const [walletBalance, setWalletBalance] = useState<number>(100000.00); // 100,000 Baht starter
  const [vipLevel, setVipLevel] = useState<string>('VIP PLUTO SILVER');
  const [username, setUsername] = useState<string>('GalaxyUser_888');
  
  // Auth Form Modal states
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authTab, setAuthTab] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [authUsername, setAuthUsername] = useState<string>('');
  const [authPassword, setAuthPassword] = useState<string>('');
  const [authPhone, setAuthPhone] = useState<string>('');
  
  // Notification / Claiming Alert Success
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [demoSpinResult, setDemoSpinResult] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);

  // Article Filter
  const [selectedArticleCategory, setSelectedArticleCategory] = useState<string>('ALL');

  // Contact Chat simulation
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'agent', text: string, time: string }>>([
    { sender: 'agent', text: 'สวัสดีค่ะท่านสมาชิกผู้มีเกียรติ ยินดีต้อนรับสู่ Galaxy Luxe VIP Support ยินดีตอบคำถามเรื่องฝาก-ถอน หรือวิธีเล่นเกมของเว็บทุกประการค่ะ', time: '14:30' }
  ]);
  const [chatInput, setChatInput] = useState<string>('');

  // Auto-clear notification toast after 3 seconds
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showNotification = (msg: string) => {
    setNotification(msg);
  };

  // Copy promotional key
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    showNotification(`คัดลอกรหัสโบนัส "${code}" สำเร็จแล้ว!`);
    setTimeout(() => setCopiedCode(null), 1500);
  };

  // Claim specific promotion action
  const handleClaimPromo = (promo: Promotion) => {
    if (!isLoggedIn) {
      setIsAuthModalOpen(true);
      return;
    }
    // Simulate updating client balance with the bonus
    const bonusAmount = (walletBalance * (promo.bonusPercentage / 100));
    const finalBonus = bonusAmount > promo.maxBonus ? promo.maxBonus : bonusAmount;
    
    setWalletBalance((prev) => prev + finalBonus);
    showNotification(`รับโปรโมชั่นสำเร็จ! เครดิตเพิ่มขึ้น +฿${finalBonus.toLocaleString()} เข้าสู่บัญชีแล้ว`);
    setActivePromoDetail(null);
  };

  // Auth operations
  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!authUsername) {
      showNotification('กรุณาระบุรหัสผู้ใช้งาน');
      return;
    }
    setUsername(authUsername);
    setIsLoggedIn(true);
    setWalletBalance(10000); // 10k credits for newly entered users
    setVipLevel('VIP NEBULA BRONZE');
    setIsAuthModalOpen(false);
    showNotification(`ยินดีต้อนรับท่านสมาชิก VIP "${authUsername}" กลับเข้าสู่กาแล็กซี!`);
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!authUsername || !authPhone) {
      showNotification('กรุณากรอกข้อมูลสมัครสมาชิกให้ครบถ้วน');
      return;
    }
    setUsername(authUsername);
    setIsLoggedIn(true);
    setWalletBalance(20000); // 20k bonus for signup simulation
    setVipLevel('VIP SATURN BRONZE');
    setIsAuthModalOpen(false);
    showNotification(`สมัครสมาชิกสำเร็จ! รับขวัญเครดิตฟรีเริ่มต้น ฿20,000 เข้ากระเป๋า`);
  };

  // Launching game demo simulation
  const handlePlayDemoGame = (game: Game) => {
    setActiveDemoGame(game);
    setDemoSpinResult(null);
  };

  // Simulate slot spin or live dealer deal in Demo Mode
  const handleSimulatePlay = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    
    // Determine random prizes
    const randomSeed = Math.random();
    setTimeout(() => {
      setIsSpinning(false);
      if (randomSeed > 0.45) {
        // WINNINGS!
        const winMultiply = Math.floor(Math.random() * 50) + 2;
        const winAmount = 500 * winMultiply;
        setWalletBalance((prev) => prev + winAmount);
        setDemoSpinResult(`ยินดีด้วย! คุณชนะรางวัลแจ็กพอตในรอบทดลองนี้ คว้ารางวัลมูลค่า: ฿${winAmount.toLocaleString()} (${winMultiply} เท่า!) 🌟`);
        showNotification(`ชนะรางวัลโหมดทดลองเล่นใน ${activeDemoGame?.name}: +฿${winAmount.toLocaleString()}`);
      } else {
        // LOSING SPINS
        setWalletBalance((prev) => Math.max(0, prev - 100)); 
        setDemoSpinResult(`รอบเดิมพันเสร็จสิ้น! ครั้งนี้โชคยังไม่เข้าข้าง ลองสปินปุ่มดาวตกครั้งใหม่อีกทีซิคะ! (ปรับเปลี่ยนเงินจำลอง -100)`);
      }
    }, 1200);
  };

  // Sending simulated live customer support text
  const handleSendChat = (e: FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const newMsg = { sender: 'user' as const, text: chatInput, time: 'เมื่อสักครู่' };
    setMessages((prev) => [...prev, newMsg]);
    const originalInput = chatInput;
    setChatInput('');

    // Simulated responses with VIP tone
    setTimeout(() => {
      let agentReplyText = 'ระบบตรวจสอบแล้ว ท่านสมาชิกสามารถแจ้งรับโบนัสได้ที่หน้าโปรโมชั่นโดยตรง เครดิตจะปรับอัตโนมัติภายใน 10 วินาทีค่ะ 🌌';
      
      if (originalInput.includes('ถอน') || originalInput.includes('ฝาก') || originalInput.includes('เงิน')) {
        agentReplyText = 'การทำรายการฝาก-ถอนของ Galaxy Luxe ดำเนินงานโดยธนาคารใน 10 วินาทีค่ะ หากต้องการถอนกำไร เพียงทำการยืนยัน OTP ได้รวดเร็วค่ะ';
      } else if (originalInput.includes('สมัคร') || originalInput.includes('สมาชิก')) {
        agentReplyText = 'สามารถกดปุ่ม "สมัครสมาชิก" ที่มุมบนขวา มีเพียงเบอร์โทรศัพท์มือถือก็สามารถสมัครสมาชิกระดับ VIP ของเราได้ฟรีทันทีค่ะ!';
      } else if (originalInput.includes('สูตร') || originalInput.includes('สล็อต') || originalInput.includes('บาคาร่า')) {
        agentReplyText = 'เรามีบทความแชร์ "สูตรเดินเงินและรีวิวสล็อต" ค้นคว้าได้ทางแท็บ "บทความ" เพื่อเรียนรู้ความลับจากแกรนด์มาสเตอร์ค่ะ 🌟';
      }

      setMessages((prev) => [...prev, {
        sender: 'agent',
        text: agentReplyText,
        time: 'เมื่อสักครู่'
      }]);
    }, 1200);
  };

  // Filter games database
  const filteredGames = GAMES.filter((game) => {
    const matchesCategory = selectedGameType === 'ALL' || game.type === selectedGameType;
    const matchesSearch = game.name.toLowerCase().includes(gameSearch.toLowerCase()) || 
                          game.nameEn.toLowerCase().includes(gameSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Filter articles category
  const filteredArticles = ARTICLES.filter((art) => {
    return selectedArticleCategory === 'ALL' || art.category === selectedArticleCategory;
  });

  return (
    <div className="min-h-screen bg-galaxy-dark text-white font-sans flex flex-col relative overflow-x-hidden select-none">
      
      {/* White Falling Shooting Stars Effect in Space Background */}
      <ShootingStars />

      {/* Golden Glowing Ambient Nebula Decorator in background */}
      <div className="absolute top-[-20%] left-[20%] w-[500px] h-[500px] rounded-full bg-gold-400/5 blur-[150px] -z-10 animate-pulse-slow"></div>
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] rounded-full bg-white/5 blur-[180px] -z-10"></div>
      <div className="absolute bottom-[10%] left-[-10%] w-[450px] h-[450px] rounded-full bg-gold-400/5 blur-[140px] -z-10 animate-pulse-slow"></div>

      {/* Header element */}
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        openLoginModal={() => { setAuthTab('LOGIN'); setIsAuthModalOpen(true); }} 
      />

      {/* VIP Status and wallet strip showing if logged in */}
      {isLoggedIn && (
        <div className="bg-black/95 border-b border-gold-500/10 py-2.5 px-4 text-xs">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            {/* Left side: welcome name */}
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <span className="inline-flex items-center gap-1.5 text-gold-400 font-mono font-bold tracking-wider">
                <Crown className="w-3.5 h-3.5 fill-gold-400 text-gold-400 animate-pulse" />
                {vipLevel}
              </span>
              <span className="text-gray-500">|</span>
              <span className="text-gray-300">
                ยินดีต้อนรับ คุณ <span className="text-white font-semibold">{username}</span>
              </span>
            </div>

            {/* Right side: dynamic wallet balances */}
            <div className="flex items-center justify-center sm:justify-end gap-5">
              <div className="flex items-center gap-2">
                <span className="text-gray-400 font-normal">เครดิตทดลอง:</span>
                <span className="font-mono font-bold text-gold-300 flex items-center gap-1 text-sm bg-gold-950/40 border border-gold-500/15 px-2.5 py-0.5">
                  <Coins className="w-3.5 h-3.5 text-gold-400" />
                  ฿{walletBalance.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                {/* Reset test coins button */}
                <button
                  onClick={() => {
                    setWalletBalance(100000);
                    showNotification('เติมเงินสมมติฟรีจำนวน ฿100,000 สำเร็จแล้วค่ะ สำรวจสปินได้เต็มที่!');
                  }}
                  title="เติมเงินสมมติฟรี"
                  className="bg-zinc-800 text-gold-400 p-1 rounded-sm hover:bg-gold-500 hover:text-black transition-all cursor-pointer active:scale-90"
                >
                  <RefreshCw className="w-3 h-3" />
                </button>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-gray-400 font-mono">
                <button
                  onClick={() => {
                    setIsLoggedIn(false);
                    showNotification('เข้าสู่การเป็นผู้เยี่ยมชมเรียบร้อยแล้ว');
                  }}
                  className="hover:underline text-gray-500 hover:text-white"
                >
                  ออกจากระบบ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Page Layout Switcher */}
      <main className="flex-grow">
        
        {/* =============== PAGE 1: HOME PAGE (หน้าหลัก) =============== */}
        {currentPage === 'HOME' && (
          <div className="flex flex-col gap-16 pb-20 animate-fadeIn" id="page-home">
            
            {/* Luxurious Slider element on Home Top */}
            <section className="relative">
              <PromotionsSlider 
                promotions={PROMOTIONS} 
                onSelectPromo={(promo) => {
                  setActivePromoDetail(promo);
                }}
              />
            </section>

            {/* Main Games category selection HUD */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-8 text-left">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gold-500/10 pb-6">
                <div>
                  <span className="text-xs font-mono tracking-widest text-gold-400 font-bold uppercase flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping"></span>
                    EXPERIENCE THE STELLAR CASINO
                  </span>
                  <h2 className="text-3xl font-display font-extrabold tracking-tight text-white mt-2">
                    สวรรค์ของนักเดิมพัน <span className="gold-text-gradient">ทางช้างเผือก</span>
                  </h2>
                </div>

                {/* Sub-search option in games directory */}
                <div className="relative w-full max-w-xs">
                  <input
                    type="text"
                    placeholder="ค้นหาเกมน่าเล่น..."
                    value={gameSearch}
                    onChange={(e) => setGameSearch(e.target.value)}
                    className="w-full bg-black/50 border border-gold-500/20 text-white rounded-none px-4 py-2 text-xs focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
              </div>

              {/* Responsive Category Filters */}
              <div className="flex flex-wrap items-center gap-2" id="game-filters">
                {[
                  { key: 'ALL', label: 'ทั้งหมด (ALL)' },
                  { key: 'SLOTS', label: 'สล็อตยอดฮิต (SLOTS)' },
                  { key: 'LIVE', label: 'คาสิโนสด VIP (LIVE CASINO)' },
                  { key: 'CARDS', label: 'เกมไพ่โต๊ะเสมือน (CARD GAMES)' },
                  { key: 'SPORTS', label: 'แทงกีฬาอวกาศ (SPORTSBOOK)' }
                ].map((category) => (
                  <button
                    key={category.key}
                    onClick={() => setSelectedGameType(category.key)}
                    className={`px-4 sm:px-6 py-2 sm:py-3 text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer rounded-none border
                      ${selectedGameType === category.key 
                        ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-black border-gold-400 shadow-[0_4px_15px_rgba(229,169,59,0.3)]' 
                        : 'bg-zinc-950 text-gray-400 hover:text-white hover:border-white/10 border-white/5'
                      }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              {/* Game Cards Dynamic Grid */}
              {filteredGames.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredGames.map((game) => (
                    <GameCard 
                      key={game.id} 
                      game={game} 
                      onPlayGame={handlePlayDemoGame} 
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 border border-white/5 bg-zinc-950/50">
                  <p className="text-gray-400 text-sm font-light">ไม่พบรายการเกมที่คุณต้องการค้นหาในหมวดหมู่นี้</p>
                  <button
                    onClick={() => { setSelectedGameType('ALL'); setGameSearch(''); }}
                    className="text-gold-400 text-xs font-bold underline uppercase mt-2 hover:text-gold-300"
                  >
                    แสดงเกมทั้งหมด
                  </button>
                </div>
              )}
            </section>

            {/* Live Winners statistics strip & Jackpot element */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full block">
              <LiveWinningsList />
            </section>

            {/* Bottom beautiful Call-to-action details banner */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full block text-left">
              <div className="relative overflow-hidden glass-panel border border-gold-500/25 p-8 md:p-12 shadow-[0_0_20px_rgba(229,169,59,0.1)] flex flex-col md:flex-row items-center gap-8 block">
                <div className="absolute inset-0 galaxy-overlay opacity-35"></div>
                
                <div className="flex-grow relative z-10 flex flex-col gap-3">
                  <span className="text-gold-400 text-xs font-mono font-bold tracking-widest uppercase">
                    JOIN THE ELITE OF UNiverse GAMING
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-white leading-tight">
                    สมัครสมาชิกร่วมทางสะสมประวัติความประพฤติ <span className="gold-text-gradient">สิทธิประโยชน์พิเศษ VIP</span>
                  </h3>
                  <p className="text-gray-400 text-sm max-w-2xl font-light">
                    เป็นคนกลุ่มแรกที่เข้าสัมผัสสวรรค์แห่งความเร็ว อัตราจ่ายสูงระดับทวีคูณ เงินคืนสุทธิรายวัน พร้อมโฮสต์ซอฟต์เซ็นเซอร์คอยเคียงข้าง แนะนำวิธีพิชิตค่านิยมเกมส์
                  </p>
                </div>

                <div className="flex-shrink-0 relative z-10 w-full sm:w-auto flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={() => { setAuthTab('REGISTER'); setIsAuthModalOpen(true); }}
                    className="w-full sm:w-auto bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 font-bold font-mono text-black text-xs px-8 py-4.5 tracking-wider uppercase rounded-sm hover:scale-105 transition-all duration-300 active:scale-95 text-center cursor-pointer shadow-[0_5px_24px_rgba(229,169,59,0.25)]"
                  >
                    สมัครสมาชิกรวดเร็ว
                  </button>
                  <button
                    onClick={() => { setCurrentPage('CONTACT'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="w-full sm:w-auto bg-black border border-white/20 text-white font-bold text-xs px-8 py-4.5 tracking-wider uppercase hover:border-gold-300 hover:text-gold-300 transition-colors duration-200 text-center cursor-pointer"
                  >
                    ปรึกษาแอดมินก่อน
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* =============== PAGE 2: PROMOTIONS PAGE (โปรโมชั่น) =============== */}
        {currentPage === 'PROMOTIONS' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10 text-left animate-fadeIn animate-duration-500" id="page-promotions">
            
            {/* Page Header text */}
            <div className="flex flex-col gap-2 border-b border-white/5 pb-6">
              <span className="text-xs font-mono tracking-widest text-gold-400 font-bold uppercase flex items-center gap-2">
                <Gift className="w-4 h-4" />
                DIGNIFIED VIP REWARDS
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white">
                โปรโมชั่นความหรูหราอลังการ <span className="gold-text-gradient">คาร์ดินัลโบนัส</span>
              </h2>
              <p className="text-gray-400 text-sm font-light mt-1">
                เติมคุณค่าให้กับเครดิตทุกบาทของท่าน ด้วยโบนัสหลากหลายตัวช่วยที่จะช่วยเปิดดาวดวงใหม่เพื่อคว้าแจ็กพอตทองคำได้รวดเร็วขึ้น
              </p>
            </div>

            {/* List of interactive Promo cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PROMOTIONS.map((promo) => (
                <div 
                  key={promo.id} 
                  className="bg-zinc-950/80 border border-white/5 rounded-none overflow-hidden hover:border-gold-500/40 transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.6)] flex flex-col justify-between"
                  id={`promo-card-${promo.id}`}
                >
                  <div className="relative aspect-[21/9] w-full bg-zinc-900 overflow-hidden">
                    <img 
                      src={promo.image} 
                      referrerPolicy="no-referrer"
                      alt={promo.title}
                      className="w-full h-full object-cover select-none filter brightness-90 hover:scale-105 duration-700 transition-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"></div>
                    <div className="absolute inset-0 galaxy-overlay opacity-30"></div>
                    
                    {/* Floating exclusive gold badge */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-gradient-to-r from-gold-500 to-gold-600 text-black text-[10px] font-black tracking-widest px-3 py-1 uppercase shadow-[0_2px_10px_rgba(229,169,59,0.3)]">
                        {promo.badge}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col gap-4 text-left">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-white font-bold text-lg cursor-pointer hover:text-gold-300 transition-colors" onClick={() => setActivePromoDetail(promo)}>
                        {promo.title}
                      </h3>
                      <p className="text-xs text-gold-400 font-mono tracking-wider font-semibold uppercase">
                        {promo.titleEn}
                      </p>
                    </div>

                    <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light line-clamp-3">
                      {promo.description}
                    </p>

                    {/* Highlights parameters row inside Promo box */}
                    <div className="grid grid-cols-2 gap-4 bg-black/40 border border-white/5 p-4 rounded-sm text-xs font-mono">
                      <div>
                        <p className="text-gray-500">ฝากเงินขั้นต่ำ</p>
                        <p className="text-sm font-bold text-white mt-1">฿{promo.minDeposit.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">จ่ายโบนัสสูงสุด</p>
                        <p className="text-sm font-bold text-gold-300 mt-1">
                          {promo.maxBonus === 999999 ? 'ไม่จำกัดยอดสูงสุด' : `฿${promo.maxBonus.toLocaleString()}`}
                        </p>
                      </div>
                    </div>

                    {/* Action buttons with quick copy code */}
                    <div className="flex items-center gap-3 pt-2">
                      <button
                        onClick={() => setActivePromoDetail(promo)}
                        className="flex-grow bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-white font-serif tracking-wider py-2.5 text-xs font-bold uppercase cursor-pointer"
                      >
                        เงื่อนไขโปรโมชั่น
                      </button>
                      <button
                        onClick={() => handleClaimPromo(promo)}
                        className="flex-grow bg-gradient-to-r from-gold-500 to-gold-600 hover:brightness-110 text-black font-bold py-2.5 text-xs tracking-wider uppercase active:scale-95 duration-200 cursor-pointer shadow-[0_2px_10px_rgba(229,169,59,0.2)]"
                      >
                        กดรับโบนัสคุณค่า
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* VIP Lounge Information footer */}
            <div className="glass-panel border-gold-500/20 p-8 flex flex-col md:flex-row items-center gap-8 block bg-gradient-to-r from-galaxy-panel via-galaxy-deep to-galaxy-panel">
              <div className="w-16 h-16 rounded-full border border-gold-400/30 flex items-center justify-center bg-black">
                <Crown className="w-8 h-8 text-gold-400 animate-pulse" />
              </div>
              <div className="text-left flex-grow">
                <h4 className="text-white font-display font-black text-lg">
                  ระบบผู้จัดลำดับความประพฤติ VIP ของหมวดหมู่การตลาด
                </h4>
                <p className="text-gray-400 text-xs mt-1 leading-relaxed font-light">
                  นอกจากโปรโมชั่นข้างต้น ทุกยอดการหมุนเวียนเครดิตจะถูกนับเป็นคะแนนเพื่ออัพระดับดาวประจำท่าน รับสิทธิ์เข้าหอผู้มีอุปการคุณคัดเลือกเพื่อรับโบนัสของขวัญวันเกิด คอมมิชชั่นส่วนตัว พนักงานผู้ประสานงานพิเศษ และลิมิตปริมาณฝากถอนต่อวันที่สูงกว่าคนทั่วๆ ไป
                </p>
              </div>
              <button
                onClick={() => { setAuthTab('LOGIN'); setIsAuthModalOpen(true); }}
                className="bg-transparent border border-gold-500 text-gold-400 px-6 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-gold-500 hover:text-black duration-300 cursor-pointer"
              >
                เช็คระดับ VIP
              </button>
            </div>
          </div>
        )}

        {/* =============== PAGE 3: ARTICLES PAGE (บทความ) =============== */}
        {currentPage === 'ARTICLES' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10 text-left animate-fadeIn animate-duration-500" id="page-articles">
            
            {/* Page Header text */}
            <div className="flex flex-col gap-2 border-b border-white/5 pb-6">
              <span className="text-xs font-mono tracking-widest text-gold-400 font-bold uppercase flex items-center gap-2">
                <FileText className="w-4 h-4" />
                STELLAR INSIGHTS & KNOWLEDGE
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white">
                บทความสาระ <span className="gold-text-gradient">กลยุทธ์และข่าวสารคาสิโน</span>
              </h2>
              <p className="text-gray-400 text-sm font-light mt-1">
                อ่านเพื่อเตรียมตัวอย่างชาญฉลาด! รวมคำแนะนำ เคล็ดลับ วิธีดูเว็บบาคาร่า-สล็อตแตกง่าย และข่าวสารอัปเดตที่เสิร์ฟโดยเจินส์ระดับเซียนของเว็บเรา
              </p>
            </div>

            {/* Live Filter of Article categories */}
            <div className="flex flex-wrap items-center gap-2" id="article-filters">
              {[
                { key: 'ALL', label: 'ทั้งหมด (SHOW ALL)' },
                { key: 'STRATEGY', label: 'กลยุทธ์การเดิมพัน (STRATEGIES)' },
                { key: 'GUIDE', label: 'รีวิวเทคนิค (GAME REVIEWS)' },
                { key: 'NEWS', label: 'ความรู้เรื่องคาสิโน (SECURE GUIDELINES)' }
              ].map((category) => (
                <button
                  key={category.key}
                  onClick={() => setSelectedArticleCategory(category.key)}
                  className={`px-4 sm:px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer border
                    ${selectedArticleCategory === category.key 
                      ? 'bg-[#ffffff] text-black border-white shadow-[0_2px_10px_rgba(255,255,255,0.15)]' 
                      : 'bg-zinc-950/80 text-gray-400 hover:text-white hover:border-white/15 border-white/5'
                    }`}
                >
                  {category.label}
                </button>
              ))}
            </div>

            {/* Articles List display grid */}
            {filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filteredArticles.map((article) => (
                  <article 
                    key={article.id} 
                    className="bg-zinc-950/70 border border-white/5 hover:border-gold-500/25 transition-all duration-300 flex flex-col justify-between group h-full"
                    id={`art-card-${article.id}`}
                  >
                    <div>
                      {/* Figure of visual */}
                      <div className="relative aspect-[16/10] bg-zinc-900 w-full overflow-hidden">
                        <img 
                          src={article.image} 
                          referrerPolicy="no-referrer"
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent"></div>
                        
                        {/* Static categories strip */}
                        <div className="absolute bottom-4 left-4">
                          <span className="bg-black/80 backdrop-blur-sm text-gold-400 border border-gold-500/30 text-[9px] font-mono tracking-widest font-bold px-2 py-0.5">
                            {article.category}
                          </span>
                        </div>
                      </div>

                      {/* Header details inside card */}
                      <div className="p-6 flex flex-col gap-3">
                        <div className="flex items-center gap-4 text-[11px] text-gray-400 font-mono">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-gold-600" />
                            {article.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-gold-600" />
                            {article.readTime}
                          </span>
                        </div>

                        <h3 
                          onClick={() => setActiveArticle(article)}
                          className="text-white text-base font-bold line-clamp-2 leading-snug cursor-pointer group-hover:text-gold-300 transition-colors"
                        >
                          {article.title}
                        </h3>

                        <p className="text-gray-400 text-xs sm:text-sm line-clamp-3 leading-relaxed font-normal">
                          {article.summary}
                        </p>
                      </div>
                    </div>

                    {/* Footer values inside article card */}
                    <div className="px-6 pb-6 pt-3 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[11px] text-gray-500 font-mono">
                        เขียนโดย: {article.author}
                      </span>
                      
                      <button
                        onClick={() => setActiveArticle(article)}
                        className="text-gold-400 text-xs font-bold hover:text-white flex items-center gap-1 group-hover:underline transition-all duration-200 cursor-pointer"
                      >
                        <span>เปิดอ่านเนื้อหา</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 duration-200" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 border border-white/5 bg-zinc-950">
                <p className="text-gray-400 text-sm">ไม่พบเอกสารบทความในหมวดหมู่นี้</p>
              </div>
            )}
          </div>
        )}

        {/* =============== PAGE 4: CONTACT PAGE (ติดต่อเรา) =============== */}
        {currentPage === 'CONTACT' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10 text-left animate-fadeIn animate-duration-500" id="page-contact">
            
            {/* Page Header text */}
            <div className="flex flex-col gap-2 border-b border-white/5 pb-6">
              <span className="text-xs font-mono tracking-widest text-gold-400 font-bold uppercase flex items-center gap-2">
                <Phone className="w-4 h-4" />
                CELESTIAL SUPPORT LINE 24/7
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white">
                ช่องทางการติดต่อ และ <span className="gold-text-gradient">ฝ่ายช่วยเหลือลูกค้า</span>
              </h2>
              <p className="text-gray-400 text-sm font-light mt-1">
                เราเตรียมความกระตือรือร้นและใส่ใจสูงสุดเพื่อโอบอุ้มท่าน มีแอดมินพร้อมประสานงานฝากถอน แนะนำวิธีเล่น หรือแก้ไขระบบบัญชีผู้เล่นโดยทันทีโดยไม่มีวันหยุดพักผ่อน
              </p>
            </div>

            {/* Split layout: Form vs. Custom Support Chat Simulation */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Box 1: Core Standard contact details */}
              <div className="lg:col-span-1 flex flex-col gap-6">
                <div className="glass-panel p-6 flex flex-col gap-6">
                  <h3 className="text-white font-display font-semibold text-sm tracking-widest uppercase border-b border-white/5 pb-3">
                    ช่องทางพริวิเลจ VIP
                  </h3>

                  <div className="flex flex-col gap-4">
                    {/* Lin ID card */}
                    <div className="p-4 bg-black/40 border border-[#06c755]/10 rounded-sm">
                      <p className="text-[10px] text-[#06c755] font-mono font-bold tracking-widest uppercase">LINE OFFICIAL SECURE</p>
                      <p className="text-lg font-bold text-white mt-1">@GALAXYLUXE</p>
                      <p className="text-[11px] text-gray-400 mt-1">ช่องทางหลัก สอบถามปัญหา ฝาก-ถอน และข่าวล่ารับโบนัสดีที่สุด</p>
                      <a
                        href="https://line.me"
                        target="_blank"
                        rel="referrer"
                        className="inline-flex items-center gap-1.5 bg-[#06c755] hover:bg-[#05b34c] text-white px-4 py-1.5 text-[11px] font-bold tracking-wide uppercase mt-3 rounded-sm duration-200"
                      >
                        เพิ่มเพื่อนในไลน์
                      </a>
                    </div>

                    {/* Email / Tele Card */}
                    <div className="p-4 bg-black/40 border border-gold-500/15 rounded-sm flex flex-col gap-2 text-xs">
                      <div>
                        <p className="text-gray-500 font-mono">TELEGRAM VIP SUPPORT</p>
                        <p className="font-bold text-white mt-0.5">t.me/GalaxyLuxeVIP</p>
                      </div>
                      <div className="border-t border-white/5 pt-2 mt-2">
                        <p className="text-gray-500 font-mono">EMAIL INQUIRIES</p>
                        <p className="font-bold text-white mt-0.5">support@galaxyluxe.online</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-950 p-4 border border-white/5 rounded-sm">
                    <p className="text-gray-400 text-[11px] leading-relaxed font-light">
                      *ท่านสามารถแคปเจอร์สติกเกอร์บัตร VIP หรือหลักฐานฝากเงินส่งเข้ามายังแอดมิน เพื่อความแม่นยำและรวดเร็วสูงสุดในการปรับบัญชีรายวันของท่าน
                    </p>
                  </div>
                </div>

                {/* Secure certificate frame */}
                <div className="glass-panel p-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-full border border-gold-500/20 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-gold-400" />
                  </div>
                  <div className="text-left text-xs">
                    <p className="font-bold text-white">ตรวจสอบความโปร่งใสผ่านใบอนุญาต</p>
                    <p className="text-gray-400 mt-0.5">เว็บไซต์นี้คุมสิทธิ์ตรวจสอบโดยหน่วยประเมินความยุติธรรมสากล 100%</p>
                  </div>
                </div>
              </div>

              {/* Box 2: Smart Simulated Live Support Conversation Interface (highly luxurious and interactive) */}
              <div className="lg:col-span-2 glass-panel p-6 flex flex-col justify-between h-[450px] sm:h-[500px] border border-gold-500/25">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-9 h-9 rounded-full bg-zinc-900 border border-gold-500/30 flex items-center justify-center">
                        <Crown className="w-4 h-4 text-gold-400 animate-pulse" />
                      </div>
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-zinc-950 rounded-full"></span>
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-white">Galaxy Live Concierge Support</p>
                      <p className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest font-bold">แอดมินประจำการตอบกลับไว 10 วินาที</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500 font-mono">SYS-ONLINE #246</span>
                </div>

                {/* Chats view viewport */}
                <div className="flex-grow my-4 overflow-y-auto pr-1 flex flex-col gap-3 max-h-[300px] sm:max-h-[350px]">
                  {messages.map((m, idx) => {
                    const isAgent = m.sender === 'agent';
                    return (
                      <div 
                        key={idx} 
                        className={`flex flex-col max-w-[85%] ${isAgent ? 'self-start text-left' : 'self-end text-right'}`}
                      >
                        <div className={`p-3 rounded-sm text-xs sm:text-sm leading-relaxed ${
                          isAgent 
                            ? 'bg-zinc-900 border border-gold-500/10 text-white' 
                            : 'bg-gradient-to-r from-gold-600 to-gold-500 text-black font-medium'
                        }`}>
                          <p>{m.text}</p>
                        </div>
                        <span className="text-[9px] text-gray-500 font-mono mt-1 px-1">
                          {m.time}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Form to feed typing */}
                <form onSubmit={handleSendChat} className="border-t border-white/5 pt-4 flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="ถามเกี่ยวกับสมัครสมาชิก, ฝากเงินขั้นต่ำ, โบนัส..."
                    className="flex-grow bg-black border border-gold-500/10 text-white px-4 py-2 text-xs sm:text-sm focus:outline-none focus:border-gold-500 transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-gold-500 to-gold-600 hover:brightness-110 text-black px-5 font-bold uppercase tracking-wider text-xs flex items-center gap-1 cursor-pointer active:scale-95 duration-100"
                  >
                    <span>ส่งแชท</span>
                    <Send className="w-3 h-3" />
                  </button>
                </form>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Footer element */}
      <Footer 
        setCurrentPage={setCurrentPage} 
        openLoginModal={() => { setAuthTab('LOGIN'); setIsAuthModalOpen(true); }} 
      />

      {/* ================= MODAL 1: PROMOTION DETAIL (เงื่อนไขและรับสิทธิ์โปรโมชั่น) ================= */}
      {activePromoDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn" id="promo-modal">
          <div className="relative w-full max-w-2xl bg-[#09090e] border border-gold-500/40 shadow-[0_0_50px_rgba(229,169,59,0.3)] overflow-hidden">
            {/* Ambient gold glow */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-400 via-gold-300 to-gold-600"></div>

            {/* Header / Title bar */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between text-left">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-gold-400 font-bold uppercase">{activePromoDetail.badge}</span>
                <h3 className="text-xl font-display font-black text-white mt-1">{activePromoDetail.title}</h3>
              </div>
              <button 
                onClick={() => setActivePromoDetail(null)}
                className="p-1.5 bg-zinc-900 border border-white/10 hover:border-gold-500 text-gray-400 hover:text-white transition-all cursor-pointer rounded-sm active:scale-90"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scroll Body */}
            <div className="p-6 flex flex-col gap-6 text-left max-h-[70vh] overflow-y-auto scrollbar-thin">
              
              {/* Promo Banner Image inside modal */}
              <div className="aspect-[21/9] w-full bg-zinc-900 overflow-hidden relative border border-white/5">
                <img src={activePromoDetail.image} referrerPolicy="no-referrer" alt={activePromoDetail.title} className="w-full h-full object-cover select-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090e] to-transparent"></div>
              </div>

              {/* Summary Description */}
              <div className="flex flex-col gap-4">
                <p className="text-gray-300 text-sm leading-relaxed font-light whitespace-pre-line">
                  {activePromoDetail.longDescription}
                </p>
              </div>

              {/* Terms Table */}
              <div className="flex flex-col gap-3">
                <h4 className="text-xs font-mono tracking-widest text-gold-400 font-bold uppercase">ข้อตกลงและหลักเกณฑ์เงื่อนไขโบนัส</h4>
                <div className="divide-y divide-white/5 bg-black/45 border border-white/5 px-4 rounded-sm text-sm">
                  <div className="py-3 flex justify-between">
                    <span className="text-gray-400">ฝากเงินขั้นต่ำเพื่อรับโปรโมชั่นนี้:</span>
                    <span className="font-bold text-white font-mono">฿{activePromoDetail.minDeposit.toLocaleString()}</span>
                  </div>
                  <div className="py-3 flex justify-between">
                    <span className="text-gray-400">โบนัสจ่ายออกสูงสุด:</span>
                    <span className="font-bold text-gold-400 font-mono">
                      {activePromoDetail.maxBonus === 999999 ? 'ไม่จ่ายเพดาน ลิมิตจ่ายไม่จำกัด' : `฿${activePromoDetail.maxBonus.toLocaleString()}`}
                    </span>
                  </div>
                  <div className="py-3 flex justify-between">
                    <span className="text-gray-400">เงื่อนไขการคิดยอดเทิร์นโอเวอร์:</span>
                    <span className="font-bold text-white font-mono">10X (ยอดฝากบวกโบนัสสล็อต) หรือ 25X (คาสิโนสด)</span>
                  </div>
                  <div className="py-3 flex justify-between">
                    <span className="text-gray-400">ระยะเวลาเครดิตโบนัสคลาดเคลื่อน:</span>
                    <span className="font-semibold text-white">ไม่มีวันหมดอายุ สามารถถอนออกได้ทันทีเมื่อครบเทิร์น</span>
                  </div>
                </div>
              </div>

              {/* Bonus Code Copy block */}
              <div className="bg-black border border-gold-500/10 p-4 rounded-sm flex items-center justify-between">
                <div className="text-left">
                  <p className="text-[10px] text-gray-500 font-mono uppercase">รหัสโปรโมชั่นประจำสมาชิก</p>
                  <p className="text-base font-mono font-extrabold text-[#ffffff] tracking-wider mt-0.5">{activePromoDetail.code}</p>
                </div>
                <button
                  onClick={() => handleCopyCode(activePromoDetail.code)}
                  className="bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-gold-400 px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 duration-200 cursor-pointer rounded-sm"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>คัดลอกรหัส</span>
                </button>
              </div>

            </div>

            {/* Modal Footer actions */}
            <div className="p-6 border-t border-white/5 flex items-center justify-end gap-3 bg-[#07070a]">
              <button
                onClick={() => setActivePromoDetail(null)}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider border border-white/10 hover:border-white/20 text-gray-400 hover:text-white duration-200 cursor-pointer"
              >
                ย้อนกลับ
              </button>
              <button
                onClick={() => handleClaimPromo(activePromoDetail)}
                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:brightness-110 text-black px-6 py-2.5 text-xs font-bold uppercase tracking-wider duration-200 active:scale-95 cursor-pointer"
              >
                ยืนยันกดรับสิทธิ์ทันที
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL 2: GAME DEMO LAUNCHER (ทดลองเล่นสปินแบบอัจฉริยะ) ================= */}
      {activeDemoGame && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fadeIn" id="game-demo-modal">
          <div className="relative w-full max-w-3xl bg-[#08080c] border border-gold-400/40 shadow-[0_0_50px_rgba(229,169,59,0.35)] overflow-hidden text-left">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 to-gold-400"></div>

            {/* Top Bar info */}
            <div className="p-4 sm:p-5 border-b border-white/5 flex items-center justify-between bg-black/40">
              <div className="flex items-center gap-3">
                <span className="bg-gold-500/10 text-gold-400 border border-gold-500/20 px-2 py-0.5 text-[9px] font-mono font-bold tracking-widest uppercase rounded-sm">
                  DEMO INTERFACE ● โหมดจำลอง
                </span>
                <h3 className="text-white font-bold text-sm sm:text-base line-clamp-1">{activeDemoGame.name}</h3>
              </div>
              <button 
                onClick={() => setActiveDemoGame(null)}
                className="p-1.5 bg-zinc-900 border border-white/10 text-gray-400 hover:text-white hover:border-gold-500 transition-all cursor-pointer rounded-sm"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Simulated Game Window Viewport */}
            <div className="p-6 md:p-8 flex flex-col items-center justify-center gap-6 bg-radial from-zinc-900 to-[#08080c] relative min-h-[300px] text-center">
              
              {/* Star dust decorative overlay */}
              <div className="absolute inset-0 galaxy-overlay opacity-25 pointer-events-none"></div>

              {/* Big Screen Display */}
              <div className="relative z-10 w-full max-w-md bg-zinc-950/80 border border-white/5 p-6 rounded-sm shadow-xl">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-gold-500/30 flex items-center justify-center animate-spin-pulse">
                    <Sparkles className="w-8 h-8 text-gold-400 animate-pulse" />
                  </div>
                  
                  <p className="text-xs text-gold-400 uppercase tracking-widest font-mono select-none">SPINNING FORCE GENERATOR</p>
                  <p className="text-xl sm:text-2xl font-black text-white px-2">
                    ฿{(100).toLocaleString()} <span className="text-xs text-gray-500 font-normal">บาทต่อรอบที่สปิน</span>
                  </p>
                  
                  {/* Results box */}
                  <div className="w-full min-h-[60px] bg-black/60 border border-white/5 p-3 flex items-center justify-center rounded-sm">
                    {demoSpinResult ? (
                      <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed animate-fadeIn">
                        {demoSpinResult}
                      </p>
                    ) : (
                      <p className="text-xs text-gray-400 leading-normal">
                        พร้อมที่จะพิสูจน์ระบบดวงวิหารคาสิโนหรือยังคะ? กดสปินด้านล่างฟรี เพื่อลุ้นคูณสูงสุดถึง <span className="text-gold-400 font-bold">{activeDemoGame.multiplier}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Spinning Buttons */}
              <div className="flex items-center gap-4 relative z-10">
                <button
                  type="button"
                  onClick={handleSimulatePlay}
                  disabled={isSpinning}
                  className={`px-8 py-4.5 font-black text-xs sm:text-sm uppercase tracking-widest rounded-sm min-w-[200px] transition-all duration-300 active:scale-95 cursor-pointer flex items-center justify-center gap-2
                    ${isSpinning 
                      ? 'bg-zinc-800 text-gray-400 cursor-not-allowed border border-white/5' 
                      : 'bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 text-black hover:brightness-110 shadow-[0_5px_22px_rgba(229,169,59,0.3)]'
                    }`}
                >
                  {isSpinning ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>กำลังสปินเสี่ยงดวง...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-black text-black" />
                      <span>สปินสล๊อตคุณค่า!</span>
                    </>
                  )}
                </button>
              </div>

              {/* Simulation Wallet info in Demo */}
              <p className="text-xs text-gray-400 relative z-10 font-normal">
                กระเป๋าเงินจำลองของคุณยังเหลือคงเหลือ: <span className="text-gold-300 font-bold font-mono">฿{walletBalance.toLocaleString()}</span> (ทดสอบได้เพื่อความสุข)
              </p>
            </div>

            {/* Modal Footer warning */}
            <div className="p-4 sm:p-5 border-t border-white/5 bg-black flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-gray-500">
              <p>
                *นี่เป็นการจำลองเพื่อเป็นตัวอย่างภาพและอัตรารางวัล การลุ้นโชคความจริงขึ้นกับจังหวะการกด
              </p>
              <button
                type="button"
                onClick={() => {
                  setWalletBalance(100000);
                  setDemoSpinResult(null);
                  showNotification('รีเซ็ตยอดเครดิตโหมดเดโมกลับเป็นปกติแล้วค่ะ');
                }}
                className="text-gold-400 hover:text-white underline font-bold"
              >
                รีเซ็ตเครดิตจำลอง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL 3: ARTICLE OVERLAY (อ่านบทความขนาดเต็ม) ================= */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn" id="article-modal">
          <div className="relative w-full max-w-3xl bg-[#09090e] border border-white/10 shadow-[0_0_40px_rgba(255,255,255,0.05)] overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-zinc-400 via-zinc-200 to-zinc-500"></div>

            {/* Top Bar with Title */}
            <div className="p-5 sm:p-6 border-b border-white/5 flex items-center justify-between text-left">
              <div>
                <span className="bg-gold-500/10 text-gold-400 border border-gold-500/10 px-2 py-0.5 text-[10px] font-mono tracking-widest font-bold uppercase rounded-sm">
                  {activeArticle.categoryLabel}
                </span>
                <h3 className="text-lg font-bold text-white mt-1.5">{activeArticle.title}</h3>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-1.5 bg-zinc-900 border border-white/10 text-gray-400 hover:text-white transition-all cursor-pointer rounded-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Typography reading block body */}
            <div className="p-6 sm:p-8 flex flex-col gap-6 text-left max-h-[70vh] overflow-y-auto scrollbar-thin">
              
              {/* Cover visual banner inside Article read popup */}
              <div className="aspect-[21/9] w-full bg-zinc-900 overflow-hidden relative">
                <img src={activeArticle.image} referrerPolicy="no-referrer" alt={activeArticle.title} className="w-full h-full object-cover select-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090e] to-transparent"></div>
              </div>

              {/* Meta stats bar */}
              <div className="flex items-center gap-6 text-xs text-gray-400 font-mono border-b border-white/5 pb-4">
                <span className="flex items-center gap-1.5 font-light">
                  <User className="w-4 h-4 text-gold-500" />
                  แอดมิน: {activeArticle.author}
                </span>
                <span className="flex items-center gap-1.5 font-light">
                  <Calendar className="w-4 h-4 text-gold-500" />
                  เผยแพร่โพสต์: {activeArticle.date}
                </span>
                <span className="flex items-center gap-1.5 font-light">
                  <Eye className="w-4 h-4 text-gold-500" />
                  ยอดการเข้าชม: {activeArticle.views.toLocaleString()} ครั้ง
                </span>
              </div>

              {/* Rich contents area */}
              <div className="text-gray-300 text-sm sm:text-base leading-relaxed font-light whitespace-pre-line flex flex-col gap-4">
                {activeArticle.content}
              </div>

              {/* Safe Tip alert panel */}
              <div className="bg-zinc-950 p-4 border-l-4 border-gold-500 rounded-sm">
                <p className="text-xs text-gray-400 leading-normal font-light">
                  *ข้อมูลและรีวิวสูตรข้างต้นได้รับการเรียบเรียงขึ้นเพื่อประดับสติและแนวทางเพื่อความรัดกุมเท่านั้น ทางทีมสนับสนุนของ Galaxy Luxe สนับสนุนผู้เล่นด้วยความจริงใจดั่งดวงดารานำทางชีวิต
                </p>
              </div>

            </div>

            {/* Modal Bottom Actions */}
            <div className="p-5 sm:p-6 border-t border-white/5 flex items-center justify-between bg-zinc-950 text-xs">
              <span className="text-gray-500 font-mono uppercase tracking-wider">
                GALAXY READ SESSION VIP
              </span>
              <button
                onClick={() => setActiveArticle(null)}
                className="bg-white text-black px-6 py-2.5 font-bold uppercase tracking-wider rounded-sm hover:-translate-y-0.5 active:scale-95 duration-200 cursor-pointer"
              >
                ปิดหน้าต่างอ่านบทความ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL 4: LOGIN / REGISTER MODAL (เข้าสู่ระบบ สมาชิก VIP) ================= */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn" id="auth-modal">
          <div className="relative w-full max-w-md bg-zinc-950 border border-gold-500/35 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 to-gold-400"></div>

            {/* Tabs for switching Login / Register */}
            <div className="grid grid-cols-2 text-center text-xs font-bold tracking-widest uppercase border-b border-white/5 select-none bg-black">
              <button
                onClick={() => setAuthTab('LOGIN')}
                id="modal-tab-login"
                className={`py-4 cursor-pointer transition-colors duration-200
                  ${authTab === 'LOGIN' ? 'text-gold-300 border-b-2 border-gold-500 bg-[#08080c]' : 'text-gray-500 hover:text-white'}`}
              >
                เข้าสู่ระบบ VIP
              </button>
              <button
                onClick={() => setAuthTab('REGISTER')}
                id="modal-tab-register"
                className={`py-4 cursor-pointer transition-colors duration-200
                  ${authTab === 'REGISTER' ? 'text-gold-300 border-b-2 border-gold-500 bg-[#08080c]' : 'text-gray-500 hover:text-white'}`}
              >
                สมัครสมาชิกรถดารา
              </button>
            </div>

            {/* Modal Close */}
            <button 
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-3.5 right-3 px-2 py-1 text-gray-500 hover:text-white transition-colors cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Dynamic Auth forms */}
            <div className="p-6 md:p-8 text-left">
              {authTab === 'LOGIN' ? (
                /* LOGIN FORM */
                <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-400 uppercase tracking-wider font-mono">ชื่อผู้ใช้ (Username):</label>
                    <input
                      type="text"
                      required
                      placeholder="กรอกชื่อผู้ใช้ เช่น galaxy_user88"
                      value={authUsername}
                      onChange={(e) => setAuthUsername(e.target.value)}
                      className="w-full bg-black/60 border border-gold-500/20 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 rounded-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-400 uppercase tracking-wider font-mono">รหัสผ่านลับ:</label>
                    <input
                      type="password"
                      required
                      placeholder="กรอกรหัสผ่านเข้าคาสิโน"
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      className="w-full bg-black/60 border border-gold-500/20 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 rounded-sm"
                    />
                  </div>

                  {/* Captcha simulation */}
                  <div className="bg-zinc-900 p-3 flex items-center justify-between text-xs font-mono rounded-sm border border-white/5">
                    <span className="text-gray-400">ระดมระบบความโปร่งใส คาสิโนสากล</span>
                    <span className="text-gold-400 font-bold bg-black px-2 py-0.5 border border-gold-500/20 font-sans">#SECURE-OK</span>
                  </div>

                  <button
                    type="submit"
                    id="submit-login-btn"
                    className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:brightness-110 text-black text-xs font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer active:scale-95 shadow-[0_4px_16px_rgba(229,169,59,0.2)] mt-2"
                  >
                    เข้าสู่ระบบประธานดาว
                  </button>
                  <p className="text-center text-[11px] text-gray-500 font-light select-none">
                    หากลืมรหัสผ่าน กรุณาโทรติดต่อฝ่ายสนับสนุน VIP หรือไลน์แอดมินที่แท็บ "ติดต่อแอดมิน"ค่ะ
                  </p>
                </form>
              ) : (
                /* REGISTER FORM */
                <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-400 uppercase tracking-wider font-mono">ชื่อผู้ใช้ใหม่:</label>
                    <input
                      type="text"
                      required
                      placeholder="ความยาวไม่เกิน 12 ตัวอักษร"
                      value={authUsername}
                      onChange={(e) => setAuthUsername(e.target.value)}
                      className="w-full bg-black/60 border border-gold-500/20 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 rounded-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-400 uppercase tracking-wider font-mono">เบอร์โทรศัพท์มือถือ:</label>
                    <input
                      type="tel"
                      required
                      placeholder="เช่น 098XXXXXXXX เพื่อรับ OTP ในการฝากถอน"
                      value={authPhone}
                      onChange={(e) => setAuthPhone(e.target.value)}
                      className="w-full bg-black/60 border border-gold-500/20 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 rounded-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-400 uppercase tracking-wider font-mono">รหัสผ่านลับ:</label>
                    <input
                      type="password"
                      required
                      placeholder="ตั้งรหัสที่จำง่ายและรัดกุม"
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      className="w-full bg-black/60 border border-gold-500/20 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 rounded-sm"
                    />
                  </div>

                  {/* Referral note */}
                  <div className="bg-zinc-900 p-3 rounded-sm border border-white/5 text-xs text-gray-400 font-light flex items-center gap-1.5">
                    <ShieldCheck className="w-5 h-5 text-gold-400 flex-shrink-0" />
                    <span>ข้อมูลส่วนตัวของท่านจะถูกจัดเก็บโดยระบบความปลอดภัยขั้นสูง</span>
                  </div>

                  <button
                    type="submit"
                    id="submit-register-btn"
                    className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:brightness-110 text-black text-xs font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer active:scale-95 shadow-[0_4px_16px_rgba(229,169,59,0.2)] mt-2"
                  >
                    ลงชื่อเป็นลูกค้าประธานสมาชิกใหม่
                  </button>
                  <p className="text-center text-[11px] text-gray-500 font-light select-none">
                    การกดยืนยันแสดงคุณยอมรับประมวลกฎความประพฤติสาลกอายุ 18+ ปีของเราทุกประการ
                  </p>
                </form>
              )}
            </div>

          </div>
        </div>
      )}

      {/* ================= GLOBAL REAL-TIME TRANSACTION NOTIFICATION TOAST ================= */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-[100] max-w-sm bg-black border border-gold-500 p-4 shadow-[0_4px_30px_rgba(229,169,59,0.3)] animate-slideIn">
          <div className="flex items-start gap-3 text-left">
            <div className="w-6 h-6 rounded-full bg-gold-950/80 border border-gold-500/30 flex items-center justify-center text-gold-400 animate-bounce flex-shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div className="flex-grow">
              <p className="text-xs uppercase tracking-widest font-mono font-bold text-gold-400">GALAXY SYSTEM MESSAGE</p>
              <p className="text-xs sm:text-sm text-white mt-1 leading-relaxed font-normal">
                {notification}
              </p>
            </div>
            <button 
              onClick={() => setNotification(null)}
              className="text-gray-500 hover:text-white text-xs cursor-pointer font-bold px-1"
            >
              ✕
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
