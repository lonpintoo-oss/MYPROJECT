import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Gift, Coins, Sparkles, ArrowRight } from 'lucide-react';
import { Promotion } from '../types';

interface PromotionsSliderProps {
  promotions: Promotion[];
  onSelectPromo: (promo: Promotion) => void;
}

export default function PromotionsSlider({ promotions, onSelectPromo }: PromotionsSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % promotions.length);
  }, [promotions.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + promotions.length) % promotions.length);
  }, [promotions.length]);

  // Handle auto-spinning with pause on interaction
  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay, nextSlide]);

  const handleManualSlide = (direction: 'next' | 'prev') => {
    setIsAutoPlay(false); // Disable auto-play upon interaction
    if (direction === 'next') {
      nextSlide();
    } else {
      prevSlide();
    }
    // Re-enable auto play after 10s of inactivity
    const timeout = setTimeout(() => setIsAutoPlay(true), 10000);
    return () => clearTimeout(timeout);
  };

  const currentPromo = promotions[currentIndex];

  return (
    <div 
      className="relative w-full h-[320px] md:h-[480px] lg:h-[550px] overflow-hidden group border border-gold-500/20 shadow-[0_0_30px_rgba(0,0,0,0.8)]"
      id="promotions-slider"
    >
      {/* Slides Viewport */}
      {promotions.map((promo, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={promo.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              isActive 
                ? 'opacity-100 scale-100 z-10 pointer-events-auto' 
                : 'opacity-0 scale-105 z-0 pointer-events-none'
            }`}
          >
            {/* Slide Image Background with luxury black gradient cover */}
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000" style={{ backgroundImage: `url(${promo.image})` }}>
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent md:bg-gradient-to-r md:from-galaxy-dark via-galaxy-dark/85 md:to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-galaxy-dark via-transparent to-transparent"></div>
              <div className="absolute inset-0 bg-black/40"></div>
              {/* Star dust effect */}
              <div className="absolute inset-0 galaxy-overlay opacity-30"></div>
            </div>

            {/* Content Area */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-start gap-3 md:gap-5 z-20">
                {/* Badge */}
                <span className="inline-flex items-center gap-1 px-3 py-1 text-[11px] md:text-xs font-mono font-bold tracking-wider text-black bg-gradient-to-r from-gold-300 to-gold-500 shadow-[0_0_12px_rgba(229,169,59,0.3)] select-none">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  {promo.badge}
                </span>

                {/* Promotional Title */}
                <div className="flex flex-col gap-1 md:gap-2 max-w-2xl">
                  <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-tight">
                    {promo.title.split(' ')[0]} <span className="gold-text-gradient">{promo.title.split(' ').slice(1).join(' ')}</span>
                  </h2>
                  <h3 className="text-sm md:text-lg font-mono tracking-wider text-gold-400 font-semibold uppercase">
                    {promo.titleEn}
                  </h3>
                </div>

                {/* Brief description */}
                <p className="text-gray-300 text-xs sm:text-sm md:text-base max-w-xl font-normal leading-relaxed text-left line-clamp-2 md:line-clamp-none">
                  {promo.description}
                </p>

                {/* Simple Highlights row */}
                <div className="hidden sm:flex items-center gap-6 py-2">
                  <div className="flex items-center gap-2 border-r border-gold-500/20 pr-6">
                    <Coins className="text-gold-400 w-5 h-5" />
                    <div>
                      <p className="text-[10px] text-gray-400 font-mono">ฝากขั้นต่ำ</p>
                      <p className="text-sm font-bold text-white">฿{promo.minDeposit.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gift className="text-gold-400 w-5 h-5" />
                    <div>
                      <p className="text-[10px] text-gray-400 font-mono">โบนัสสูงสุด</p>
                      <p className="text-sm font-bold text-white">฿{promo.maxBonus.toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                {/* Call to Action buttons */}
                <div className="flex items-center gap-3 md:gap-4 mt-2">
                  <button
                    onClick={() => onSelectPromo(promo)}
                    className="relative overflow-hidden group bg-gradient-to-r from-white to-gray-200 text-black px-6 md:px-8 py-2.5 md:py-3 text-xs md:text-sm font-bold uppercase tracking-wider rounded-sm hover:brightness-110 active:scale-95 duration-200"
                  >
                    รายละเอียดโปรนี้
                  </button>
                  <button
                    onClick={() => onSelectPromo(promo)}
                    className="group border border-gold-500 text-gold-300 hover:text-white hover:bg-gold-500 hover:border-gold-500 px-6 md:px-8 py-2.5 md:py-3 text-xs md:text-sm font-bold uppercase tracking-wider rounded-sm flex items-center gap-2 transition-all duration-300 active:scale-95 shadow-[0_0_15px_rgba(229,169,59,0.1)] hover:shadow-[0_0_20px_rgba(229,169,59,0.4)]"
                  >
                    <span>รับโบนัสด่วน</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 duration-200" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Navigation Arrows */}
      <button
        onClick={() => handleManualSlide('prev')}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 md:w-12 h-10 md:h-12 bg-black/60 border border-gold-500/20 text-gold-400 rounded-full hover:bg-black/90 hover:text-gold-300 hover:border-gold-500/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        id="slider-prev-btn"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={() => handleManualSlide('next')}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 md:w-12 h-10 md:h-12 bg-black/60 border border-gold-500/20 text-gold-400 rounded-full hover:bg-black/90 hover:text-gold-300 hover:border-gold-500/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        id="slider-next-btn"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slider Progress Bar indicator */}
      {isAutoPlay && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/40 z-20">
          <div 
            key={currentIndex} 
            className="h-full bg-gradient-to-r from-gold-300 to-gold-600 animate-gold-shine"
            style={{
              animation: 'progress-bar 5s linear forwards',
              backgroundImage: 'linear-gradient(90deg, #dfb259, #ffe1aa, #dfb259)',
              backgroundSize: '200% 100%'
            }}
          ></div>
        </div>
      )}

      {/* Pagination bullets indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {promotions.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setIsAutoPlay(false);
              setCurrentIndex(idx);
            }}
            id={`slider-bullet-${idx}`}
            className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
              idx === currentIndex ? 'w-8 bg-gold-400 shadow-[0_0_8px_#ffd07d]' : 'w-2 bg-white/30 hover:bg-white/60'
            }`}
          ></button>
        ))}
      </div>

      <style>{`
        @keyframes progress-bar {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}
