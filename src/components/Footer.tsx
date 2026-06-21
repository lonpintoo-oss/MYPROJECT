import { Page } from '../types';
import { Crown, Shield, HelpCircle, AlertTriangle, Phone, ExternalLink } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
  openLoginModal: () => void;
}

export default function Footer({ setCurrentPage, openLoginModal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#040406] border-t border-gold-500/20 text-gray-400 font-sans" id="app-footer">
      {/* Upper Bank logos and trusted partner band */}
      <div className="border-b border-white/5 py-8 bg-black/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-4">
          <p className="text-xs font-mono tracking-widest text-gold-400 font-semibold uppercase">
            SECURE BANKS & WALLET PARTNERS ● สถาบันที่รองรับฝากถอนระบบ AUTO
          </p>
          
          {/* Bank/Wallet Badges in Luxury Stylings */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 opacity-75 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="px-4 py-2 bg-zinc-950 border border-white/10 text-xs font-bold tracking-wider rounded-sm text-purple-400 hover:border-purple-400/50 transition-colors">
              SCB AUTO
            </span>
            <span className="px-4 py-2 bg-zinc-950 border border-white/10 text-xs font-bold tracking-wider rounded-sm text-emerald-400 hover:border-emerald-400/50 transition-colors">
              KBANK AUTO
            </span>
            <span className="px-4 py-2 bg-zinc-950 border border-white/10 text-xs font-bold tracking-wider rounded-sm text-blue-400 hover:border-blue-400/50 transition-colors">
              BBL AUTO
            </span>
            <span className="px-4 py-2 bg-zinc-950 border border-white/10 text-xs font-bold tracking-wider rounded-sm text-orange-400 hover:border-orange-400/50 transition-colors">
              TRUE WALLET
            </span>
            <span className="px-4 py-2 bg-zinc-950 border border-white/10 text-xs font-bold tracking-wider rounded-sm text-amber-500 hover:border-amber-400/50 transition-colors">
              BAY SECURE
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 text-left">
        {/* Company Pitch and Brand */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full border border-gold-500 bg-black flex items-center justify-center">
              <Crown className="w-4 h-4 text-gold-400" />
            </div>
            <span className="font-display font-black tracking-widest text-[#ffffff]">
              GALAXY <span className="gold-text-gradient">LUXE</span>
            </span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed font-light">
            ยินดีต้อนรับเข้าสู่อาณาจักรคาสิโนออนไลน์ระดับ VIP ท่ามกลางหมู่ดาวที่ส่องสว่างเรืองรอง เราคือผู้ให้บริการระบบทางเลือกสล็อตและคาสิโนสดลิขสิทธิ์ตรงที่ปลอดภัย ซื่อตรง เชื่อถือได้ และให้บริการรวดเร็วสูงสุดตลอด 24 ชั่วโมง ดั่งความสว่างไสวของทางช้างเผือก
          </p>

          <div className="flex items-center gap-1.5 text-xs text-gold-400 font-mono mt-2">
            <Shield className="w-4 h-4" />
            <span>ใบอนุญาตคาสิโนออนไลน์สากลหมายเลข #GLX-REG-2026-VIP</span>
          </div>
        </div>

        {/* Quick Menu Links */}
        <div className="flex flex-col gap-4">
          <h4 className="text-[#ffffff] font-display font-bold text-sm tracking-widest uppercase border-l-2 border-gold-500 pl-3">
            หน้าบริหารหลัก
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm font-light">
            <li>
              <button 
                onClick={() => { setCurrentPage('HOME'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="hover:text-gold-300 transition-colors duration-200 cursor-pointer text-left"
              >
                หน้าหลักคาสิโน
              </button>
            </li>
            <li>
              <button 
                onClick={() => { setCurrentPage('PROMOTIONS'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="hover:text-gold-300 transition-colors duration-200 cursor-pointer text-left"
              >
                โปรโมชั่นสุดพิเศษ
              </button>
            </li>
            <li>
              <button 
                onClick={() => { setCurrentPage('ARTICLES'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="hover:text-gold-300 transition-colors duration-200 cursor-pointer text-left"
              >
                บทความสาระเทคนิค
              </button>
            </li>
            <li>
              <button 
                onClick={() => { setCurrentPage('CONTACT'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="hover:text-gold-300 transition-colors duration-200 cursor-pointer text-left"
              >
                ศูนย์ช่วยเหลือลูกค้า
              </button>
            </li>
          </ul>
        </div>

        {/* Contact and Membership actions */}
        <div className="flex flex-col gap-4">
          <h4 className="text-[#ffffff] font-display font-bold text-sm tracking-widest uppercase border-l-2 border-gold-500 pl-3">
            เข้าร่วมการเดินทาง
          </h4>
          <p className="text-xs text-gray-400 leading-normal font-light">
            สมัครง่ายใน 1 นาที ไม่คิดค่าใช้จ่ายเพิ่ม รับสล๊อตหมุนเครดิตทันทีหลังจากฝากครั้งแรก
          </p>
          <div className="flex flex-col gap-2 pt-2">
            <button
              onClick={openLoginModal}
              className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:brightness-110 text-black font-bold py-2 px-4 text-xs tracking-wider uppercase rounded-sm active:scale-95 duration-200 text-center"
            >
              สมัครสมาชิกใหม่
            </button>
            <a
              href="https://line.me"
              target="_blank"
              rel="referrer"
              className="w-full bg-[#06c755] hover:bg-[#05b34c] text-white font-bold py-2 px-4 text-xs tracking-wider uppercase rounded-sm flex items-center justify-center gap-1.5 duration-200 text-center"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>ติดต่อไลน์ @GALAXYLUXE</span>
            </a>
          </div>
        </div>
      </div>

      {/* Disclaimers & Licensing notes */}
      <div className="border-t border-white/5 bg-zinc-950 py-8 text-xs font-light text-gray-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4 text-left">
            <div className="flex items-center gap-1 text-gold-400/70 font-mono">
              <AlertTriangle className="w-4 h-4" />
              <span>ความรับผิดชอบในการเล่น:</span>
            </div>
            <p className="max-w-xl text-[11px] text-gray-500 leading-normal">
              การหมุนเงินและความบันเทิงควรเล่นเฉพาะในกรอบที่จัดสรรงบประมาณได้ด้วยสติปัญญา สำหรับผู้เล่นอายุ 18+ ปีขึ้นไปเท่านั้น เราขอส่งเสริมและรักษาแนวทางการเล่นอย่างยุติธรรมและปลอดภัยเสมอ
            </p>
          </div>

          <div className="text-center md:text-right font-mono text-[11px]">
            <span>© {currentYear} </span>
            <span className="text-gold-400 uppercase font-semibold">Galaxy Luxe Entertainment</span>
            <span>. All cosmic rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
