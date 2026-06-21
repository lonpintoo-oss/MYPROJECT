import { useState } from 'react';
import { Star, Play, Users, Sparkles, Trophy } from 'lucide-react';
import { Game } from '../types';

interface GameCardProps {
  game: Game;
  onPlayGame: (game: Game) => void;
  key?: string;
}

export default function GameCard({ game, onPlayGame }: GameCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative group bg-zinc-950/90 border border-white/5 rounded-none overflow-hidden hover:border-gold-500/50 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.5)] flex flex-col h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id={`game-card-${game.id}`}
    >
      {/* Game Image Window with Dark & Star overlays */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
        <img
          src={game.image}
          referrerPolicy="no-referrer"
          alt={game.name}
          className="w-full h-full object-cover select-none transition-transform duration-700 ease-out group-hover:scale-110"
        />
        
        {/* Galaxy ambient overlay inside the card with low opacity */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20 pointer-events-none"></div>
        <div className="absolute inset-0 galaxy-overlay opacity-20 pointer-events-none"></div>

        {/* Dynamic Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          <span className="bg-black/80 backdrop-blur-md text-gold-400 border border-gold-500/20 text-[9px] font-mono tracking-widest font-bold px-2 py-0.5 uppercase">
            {game.type}
          </span>
          {game.tag && (
            <span className="bg-gradient-to-r from-gold-600 via-gold-500 to-gold-700 text-black text-[9px] font-bold tracking-wider px-2 py-0.5 uppercase shadow-[0_2px_8px_rgba(229,169,59,0.3)]">
              {game.tag}
            </span>
          )}
        </div>

        {/* Star Rating Info */}
        <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md text-white flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-sm border border-white/10">
          <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
          <span className="font-bold">{game.rating.toFixed(1)}</span>
        </div>

        {/* Play HUD Overlay on Hover */}
        <div className={`absolute inset-0 bg-black/75 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 transition-all duration-300 z-20 ${
          isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}>
          <button
            onClick={() => onPlayGame(game)}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 border border-gold-300 flex items-center justify-center shadow-[0_0_20px_rgba(229,169,59,0.5)] transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 ease-out hover:scale-110 active:scale-95 cursor-pointer"
          >
            <Play className="w-6 h-6 text-black fill-black ml-1" />
          </button>
          
          <span className="text-gold-300 font-display font-semibold text-xs tracking-wider uppercase mt-4 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75 ease-out">
            ทดลองเล่นฟรี (Demo)
          </span>

          {game.isPopular && (
            <div className="absolute bottom-4 text-center">
              <span className="text-white/60 text-[9px] font-mono tracking-widest flex items-center justify-center gap-1">
                <Sparkles className="w-3 h-3 text-gold-400 animate-spin" />
                MOST POPULAR GAME
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Card Info Details */}
      <div className="p-4 flex flex-col justify-between flex-grow bg-gradient-to-b from-zinc-950 to-galaxy-deep border-t border-white/5">
        <div>
          {/* Game Titles */}
          <h4 className="text-white font-medium text-sm line-clamp-1 group-hover:text-gold-300 transition-colors duration-200">
            {game.name}
          </h4>
          <p className="text-gray-400 text-xs font-mono line-clamp-1 font-light tracking-wide mt-1">
            {game.nameEn}
          </p>
        </div>

        {/* Statistics and Odds Footer */}
        <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-3">
          {/* Rating / Active Players */}
          <div className="flex items-center gap-1.5 text-gray-500 text-xs font-light">
            <Users className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-mono text-[11px] text-gray-400">{game.playersCount.toLocaleString()} เล่นอยู่</span>
          </div>

          {/* Max Win Multiplier tag */}
          <div className="flex items-center gap-1 bg-gold-950/50 border border-gold-700/20 px-2 py-0.5 rounded-sm">
            <Trophy className="w-3 h-3 text-gold-400" />
            <span className="font-mono font-bold text-[10px] text-gold-300">
              {game.multiplier}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
