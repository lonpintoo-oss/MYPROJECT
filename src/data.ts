import { Promotion, Game, Article, LiveWinning } from './types';

export const PROMOTIONS: Promotion[] = [
  {
    id: 'promo-1',
    title: 'โบนัสต้อนรับสมาชิกใหม่ 300%',
    titleEn: 'WELCOME BONUS 300%',
    description: 'ต้อนรับนักเดินทางสู่กาแล็กซีสล็อตและคาสิโนสด รับโบนัสสูงสุดถึง 15,000 บาท หมุนได้จุใจด้วยเทิร์นต่ำพิเศษเพียง 10 เท่า',
    longDescription: 'โปรโมชั่นสุดพิเศษสำหรับผู้เริ่มต้นสัมผัสความหรูหราเหนือระดับ เพียงสมัครสมาชิกใหม่และทำการฝากเงินครั้งแรกเริ่มต้นเพียง 100 บาท รับโบนัสเพิ่มทันที 300% สูงสุดไม่เกิน 15,000 บาท สามารถใช้เล่นได้ทุกประเภทเกมบนเว็บไซต์ของเราทั้ง สล็อต บาคาร่า และกีฬา เงื่อนไขเทิร์นโอเวอร์เพียง 10 เท่า ถอนได้ทันทีไม่จำกัดยอด!',
    bonusPercentage: 300,
    minDeposit: 100,
    maxBonus: 15000,
    code: 'WELCOME300',
    badge: 'EXCLUSIVE',
    image: '/src/assets/images/galaxy_casino_hero_1782079420985.jpg'
  },
  {
    id: 'promo-2',
    title: 'คืนยอดเสีย VIP รายวัน 10% ไม่มีลิมิต',
    titleEn: 'DAILY VIP CASHBACK 10%',
    description: 'คืนทุนแห่งดวงดาวให้คุณทุกสิ้นวัน คืนยอดเสียสูงถึง 10% ทุกเที่ยงคืน รวดเร็ว ทันใจ ไม่ต้องทำเทิร์น ถอนได้ทันที',
    longDescription: 'ที่ Galaxy Luxe คาสิโน แม้แต่วันที่โชคไม่เข้าข้าง ดวงดาวก็ยังโอบอุ้มคุณ! สมาชิกในระดับ VIP ตั้งแต่ Bronze ขึ้นไป รับสิทธิ์คืนยอดเสียสูงถึง 10% คำนวณจากยอดเสียสุทธิรายวัน จ่ายคืนเข้าบัญชีเครดิตของท่านโดยอัตโนมัติทุกๆ เที่ยงคืน ยอดเงินดังกล่าวไม่มีเทิร์นโอเวอร์ และสามารถทำรายการถอนเงินสดออกได้เลยทันทีโดยไม่มีเงื่อนไขใดๆ เพิ่มเติม',
    bonusPercentage: 10,
    minDeposit: 500,
    maxBonus: 100000,
    code: 'GALAXYVIP',
    badge: 'VIP SPECIAL',
    image: '/src/assets/images/galaxy_casino_promo_1782079436697.jpg'
  },
  {
    id: 'promo-3',
    title: 'ฝากแรกของวัน รับเพิ่ม 50% ทันที',
    titleEn: 'DAILY FIRST DEPOSIT 50%',
    description: 'เพิ่มพลังการสปินและการวางเดิมพันของคุณได้ทุกวัน ฝากเงินครั้งแรกของวันรับเครดิตเพิ่มฟรีสูงสุด 5,000 บาท',
    longDescription: 'เติมพลังพลังชีวิตให้กับเครดิตเดิมพันของคุณด้วยดวงอาทิตย์สีทอง! สมาชิกทุกท่านที่มียอดฝากเงินครั้งแรกของวันตั้งแต่ 300 บาทขึ้นไป สามารถกดรับโปรโมชั่น "ฝากแรกของวัน 50%" รับเครดิตเพิ่มทันที สูงสุดถึง 5,000 บาท ทำยอดเทิร์นโอเวอร์เพียง 15 เท่าในหมวดหมู่เกมสล็อต หรือ 25 เท่าในหมวดหมู่คาสิโนสด',
    bonusPercentage: 50,
    minDeposit: 300,
    maxBonus: 5000,
    code: 'DAILYGOLD',
    badge: 'DAILY REWARD',
    image: '/src/assets/images/galaxy_casino_hero_1782079420985.jpg'
  },
  {
    id: 'promo-4',
    title: 'แนะนำเพื่อนสัตย์ซื่อ รับคอมมิชชั่น 1.2% ตลอดชีพ',
    titleEn: 'REPRESENT Galaxy COMMISSION 1.2%',
    description: 'สร้างรายได้พาสซีฟอินคัมไร้ขีดจำกัด เพียงชวนเพื่อนร่วมเดินทางสู่ห้วงอวกาศเดิมพัน รับคอมมิชชั่นสะสมจากทุกยอดเล่น',
    longDescription: 'ร่วมเป็นพันธมิตรระดับผู้บริหารดาวเคราะห์กับ Galaxy Luxe เพียงแชร์ลิงก์แนะนำเพื่อนของท่านออกไป เมื่อเพื่อนลงทะเบียนและเข้าเล่นในเกมใดๆ สิทธิประโยชน์คอมมิชชัน 1.2% จากยอดหมุนเวียน (Rolling) ทั้งหมดจะสะสมเข้ากระเป๋าของท่านแบบเรียลไทม์ ไร้ขีดจำกัด มอบโอกาสสร้างรายได้ที่มั่นคง มั่นคั่ง ได้ตลอดชีพแบบจัดเต็ม',
    bonusPercentage: 1.2,
    minDeposit: 0,
    maxBonus: 999999,
    code: 'GALAXYSHARE',
    badge: 'PASSIVE INCOME',
    image: '/src/assets/images/galaxy_casino_promo_1782079436697.jpg'
  }
];

export const GAMES: Game[] = [
  {
    id: 'game-1',
    name: 'สล็อต คาลิปโซ่ ออฟ อีเทอร์นิตี้',
    nameEn: 'Star Slots: Calypso of Eternity',
    type: 'SLOTS',
    tag: 'RECOMMENDED',
    rating: 4.9,
    playersCount: 14820,
    multiplier: 'X100,000',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 'game-2',
    name: 'กาแล็กซีสวีท โบนันซ่า',
    nameEn: 'Galaxy Divine Bonanza',
    type: 'SLOTS',
    tag: 'HOT',
    rating: 4.8,
    playersCount: 9430,
    multiplier: 'X21,100',
    image: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 'game-3',
    name: 'สตาร์ดัสต์ บาคาร่า ระดับพาร์ทเนอร์ส',
    nameEn: 'Stardust Speed Baccarat VIP',
    type: 'LIVE',
    tag: 'EXCLUSIVE',
    rating: 4.9,
    playersCount: 22450,
    multiplier: 'X1.95 - X8',
    image: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 'game-4',
    name: 'คอสมิก รูเล็ต สปินเนอร์ 3D',
    nameEn: 'Cosmic Quantum Roulette Limitless',
    type: 'LIVE',
    tag: 'VIP SELECTION',
    rating: 4.7,
    playersCount: 5610,
    multiplier: 'X36 - X500',
    image: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=600&q=80',
    isPopular: false
  },
  {
    id: 'game-5',
    name: 'แบล็คแจ็ค อัศวินแห่งความมืด',
    nameEn: 'Deep Orbit Blackjack VIP',
    type: 'CARDS',
    tag: 'E-CRUCIBLE',
    rating: 4.9,
    playersCount: 7850,
    multiplier: 'X2.5',
    image: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?auto=format&fit=crop&w=600&q=80',
    isPopular: false
  },
  {
    id: 'game-6',
    name: 'เนบิวล่า ไลน์ เท็กซัส โฮลเด็ม',
    nameEn: 'Nebula Ultimate Texas Hold’em',
    type: 'CARDS',
    tag: 'SKILL GAME',
    rating: 4.6,
    playersCount: 4120,
    multiplier: 'X100',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80',
    isPopular: false
  },
  {
    id: 'game-7',
    name: 'เดิมพันกีฬาอวกาศแกรนด์เอสปอร์ตส์',
    nameEn: 'Universal Mega Sportsbook',
    type: 'SPORTS',
    tag: 'LIVE BET',
    rating: 4.8,
    playersCount: 18900,
    multiplier: 'Dynamic Odds',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 'game-8',
    name: 'สล็อต สมบัติเทพแห่งดวงดาว',
    nameEn: 'Divine Helios Star Slots',
    type: 'SLOTS',
    tag: 'NEW RELEASE',
    rating: 4.9,
    playersCount: 11090,
    multiplier: 'X50,000',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=600&q=80',
    isPopular: false
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'article-1',
    title: 'สูตรบาคาร่าระดับจักรวาล: วิธีเดินเงินแบบ VIP เพื่อลดความเสี่ยงสูงสุด',
    summary: 'เผยเทคนิคการเดินเงินแบบ Martingale ประยุกต์ และดัชนีสถิติตามหาจุดกลับตัวที่คาสิโนไม่ต้องการให้คุณเรียนรู้!',
    content: 'การเล่นบาคาร่าให้ประสบความสำเร็จอย่างยั่งยืน มือกุญแจหลักไม่ได้อยู่ที่การเดาฝั่งว่าฝั่งไหนจะชนะมากกว่ากัน แต่อยู่ที่การ "บริหารความเสี่ยงและวินัยการเดินเงิน" เท่านั้น หัวใจของการเล่นคาสิโนระดับพรีเมียมมีอยู่ 3 ข้อ:\n\n1. กฎการแบ่งพอร์ตการลงทุนที่ชัดเจน: ไม่ฝากส้มหล่นลงในตะกร้าใบเดียว ควรลงเงินเดิมพันแต่ละไม้ไม่เกิน 2-5% ของพอร์ต\n2. สูตรเดินเงิน Fibonacci ร่วมกับ Martingale พลัส: ใช้ลำดับตัวเลข 1, 2, 3, 5, 8 เพื่อควบคุมขนาดเดิมพันอย่างระมัดระวัง แทนที่การทวีคูณแบบไร้ขีดจำกัด\n3. การวิเคราะห์แพทเทิร์นขอนไพ่ (Roadmaps): โดยเน้น "ขอนไพ่มังกร" และ "ขอนไพ่ปิงปอง" เมื่อเกิดการชนะต่อเนื่องเกิน 4 ตาให้ประเมินการวางเดิมพันด้วยความระมัดระวังมากขึ้น\n\nการเข้าใจเทคนิคเหล่านี้จะช่วยเปลี่ยนเกมเสี่ยงดวงธรรมดาให้กลายเป็นการใช้สติศาสตร์คํานวณสถิติเพื่อกำชัยชนะอย่างยั่งยืน',
    category: 'STRATEGY',
    categoryLabel: 'กลยุทธ์',
    date: '15 มิถุนายน 2026',
    readTime: 'อ่าน 5 นาที',
    author: 'แกรนด์มาสเตอร์ คอสมิก',
    views: 4520,
    image: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'article-2',
    title: 'รีวิวสล็อตดาวเคราะห์ทองคำ ค่ายแบรนเด็ด แตกง่ายที่สุดปี 2026',
    summary: 'ส่องฟีเจอร์เด็ดของเกมสล็อตแนวอวกาศยอดฮิต "Divine Helios" อัตราจ่ายสูง ตัวคูณสะสมโหด และระบบแจกฟรีสปินแบบออโต้อาณาจักร',
    content: 'ปี 2026 นี้มีเกมสล็อตเกมใหม่ขึ้นแท่นครองแชมป์ความนิยมอย่าง "Divine Helios" ด้วยค่า RTP (Return to Player) สูงสุดระดับพรีเมียมที่ 98.45%!\n\nสิ่งที่ทำให้เกมนี้น่าสนใจและได้รับการจัดอันดับให้เป็นเกมสล็อตที่ "แจ็กพอตแตกหนักที่สุด" ได้แก่:\n- ฟีเจอร์ Multiplied Gravity Multiplier: เมื่อสัญลักษณ์ตกลงมาเรียงกันแล้วทำลายตัวเอง ตัวคูณจะพุ่งจาก x2 ขึ้นไปที่ x10, x50 ไปจนถึง x500 แบบกระโดดข้ามขั้นได้ง่ายๆ\n- ฟีเจอร์ดวงดาวม้วนพายุ (Star Swirl): มอบฟรีสปินสลับซ้อนกันได้ทันทีเมื่อสปินเจอ Scatter วงล้อทองคำเพียง 3 สัญลักษณ์ขึ้นไป\n\nผู้เล่นส่วนใหญ่นิยมเล่นในช่วงเวลา "Time-Slot Golden Hour" ตั้งแต่เวลา 21:00 น. ถึง 01:00 น. ซึ่งตรงกับเซสชั่นเดิมพันที่มีคนออนไลน์คึกคักทำให้โบนัสและพูลแจ็กพอตกลางขยายกว้างสูงสุด',
    category: 'GUIDE',
    categoryLabel: 'รีวิวเกม',
    date: '18 มิถุนายน 2026',
    readTime: 'อ่าน 4 นาที',
    author: 'แฮร์รี่ สปินเนอร์',
    views: 3120,
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'article-3',
    title: '5 วิธีเช็คเว็บคาสิโนออนไลน์ที่มั่นคง ปลอดภัย ไม่ผ่านเอเย่นต์ ได้มาตรฐาน VIP',
    summary: 'ไม่อยากโดนโกงต้องอ่าน! วิธีสังเกตใบรับรองการให้บริการคาสิโน ระบบความเร็วฝากถอน และระบบติดต่อช่วยเหลือลูกค้า 24 ชม.',
    content: 'ปัจจุบันมีเว็บไซต์ผู้ให้บริการเกิดขึ้นมากมาย แต่หลักเกณฑ์ที่คุณจะใช้แยกแยะระหว่าง "เว็บเกรดพรีเมียมสากล" กับ "เว็บผิดกฎไม่ผ่านเกณฑ์" มีง่ายๆ 5 ข้อหลักดังนี้:\n\n1. ระบบความปลอดภัยระดับสถาบันการเงิน: มีการตั้งค่าเข้ารหัสข้อมูลการรับส่งเงินแบบ SSL Encryption (HTTPS) และไม่มีบุคคลภายนอกเข้าถึงข้อมูลได้\n2. ระบบทำรายการฝาก-ถอนเงินที่ทันใจ: ดำเนินงานโดยระบบทำรายการอัตโนมัติ (AUTO) ที่ใช้เวลารวดเร็วไม่เกิน 15 วินาที โดยไม่ต้องแจ้งยืนยันสลิปผ่านพนักงาน\n3. ลิขสิทธิ์ซอฟต์แวร์แท้ 100%: คาสิโนชั้นนำต้องดึงตรงจากค่ายเกมแม่และเซิร์ฟเวอร์หลักเท่านั้น จะไม่มีการล็อคอัตราการแพ้ชนะเด็ดขาด\n4. ทีมแอดมินสนับสนุนตลอด 24 ชั่วโมง: มีช่องทางการติดต่อที่เชื่อมต่อได้ไวและคอยบริการตอบข้อสงสัยด้วยมนุษย์จริง ไม่ใช่บอทแชทโง่ๆ\n5. มีโปรโมชั่นและโบนัสที่สมเหตุสมผล: มีตัวเลขค่าเงินและเทิร์นโอเวอร์ที่ยุติธรรม สอดคล้องกับงบประมาณและตรวจสอบเงื่อนไขแบบชัดเจน\n\nที่ Galaxy Luxe คาสิโน เราได้รับเครื่องหมายการรับรองมาตรฐานสากลพร้อมตรวจสอบเกมด้วยระบบสุ่มมาตรฐานและพร้อมบริการผู้เล่นด้วยความยุติธรรมสูงสุด',
    category: 'NEWS',
    categoryLabel: 'ข่าวสารและคำแนะนำ',
    date: '20 มิถุนายน 2026',
    readTime: 'อ่าน 6 นาที',
    author: 'แอดมิน กาแล็กซี',
    views: 5890,
    image: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=600&q=80'
  }
];

export const MOCK_WINNINGS: LiveWinning[] = [
  { id: 'win-1', username: 'vip_th***', amount: 48500, gameName: 'Star Slots', timestamp: 'เมื่อสักครู่' },
  { id: 'win-2', username: 'galaxy_pl***', amount: 154000, gameName: 'Stardust Baccarat', timestamp: '1 นาทีที่แล้ว' },
  { id: 'win-3', username: 'spin_ma***', amount: 8900, gameName: 'Divine Helios', timestamp: '2 นาทีที่แล้ว' },
  { id: 'win-4', username: 'karan_c***', amount: 32000, gameName: 'Quantum Roulette', timestamp: '3 นาทีที่แล้ว' },
  { id: 'win-5', username: 'luck_st***', amount: 620000, gameName: 'Deep Orbit Blackjack', timestamp: '5 นาทีที่แล้ว' },
  { id: 'win-6', username: 'luxe_us***', amount: 95000, gameName: 'GalaxyDivine Bonanza', timestamp: '6 นาทีที่แล้ว' },
];
