import { useEffect, useState } from 'react';

interface StarConfig {
  id: number;
  top: string;
  left: string;
  delay: string;
  duration: string;
}

export default function ShootingStars() {
  const [stars, setStars] = useState<StarConfig[]>([]);

  useEffect(() => {
    // Generate 12 beautiful random shooting stars
    const newStars: StarConfig[] = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      // Fall from the upper or middle-right quadrants
      top: `${Math.random() * 45}%`,
      left: `${50 + Math.random() * 45}%`,
      // Distribute delays beautifully for natural pacing
      delay: `${Math.random() * 12}s`,
      // Slightly varied speeds for depth (some close, some far)
      duration: `${3.5 + Math.random() * 4.5}s`,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
      {stars.map((star) => (
        <span
          key={star.id}
          className="shooting-star animate-shooting-star"
          style={{
            top: star.top,
            left: star.left,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}
