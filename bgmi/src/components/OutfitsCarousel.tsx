import React from 'react';
import Slider from 'react-slick';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const CustomArrow = ({ className, style, onClick, direction }: any) => (
  <button
    onClick={onClick}
    className={`absolute top-1/2 -translate-y-1/2 z-20 p-3 rounded-full glass border-white/10 hover:bg-neon-blue/20 transition-all ${
      direction === 'left' ? '-left-6' : '-right-6'
    }`}
  >
    {direction === 'left' ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
  </button>
);

export const OutfitsCarousel: React.FC = () => {
  const outfits = [
    { name: 'Blood Raven', rarity: 'Mythic', image: 'https://picsum.photos/seed/raven/600/800' },
    { name: 'Silvanus', rarity: 'Mythic', image: 'https://picsum.photos/seed/silvanus/600/800' },
    { name: 'Arcane Jester', rarity: 'Legendary', image: 'https://picsum.photos/seed/jester/600/800' },
    { name: 'Cyber Hunter', rarity: 'Legendary', image: 'https://picsum.photos/seed/hunter/600/800' },
    { name: 'Neon Samurai', rarity: 'Mythic', image: 'https://picsum.photos/seed/samurai/600/800' },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <CustomArrow direction="right" />,
    prevArrow: <CustomArrow direction="left" />,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 }
      }
    ]
  };

  return (
    <section className="py-24 bg-[#080808] overflow-hidden">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-black tracking-tighter uppercase">PREMIUM OUTFITS</h2>
          <div className="h-[2px] flex-1 bg-gradient-to-r from-neon-blue/40 to-transparent" />
        </div>

        <Slider {...settings} className="outfit-slider">
          {outfits.map((outfit, i) => (
            <div key={i} className="px-4">
              <motion.div
                whileHover={{ y: -10 }}
                className="relative aspect-[3/4] rounded-3xl overflow-hidden glass border-white/5 group"
              >
                <img
                  src={outfit.image}
                  alt={outfit.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-3 h-3 fill-neon-blue text-neon-blue" />
                    ))}
                  </div>
                  <h3 className="text-xl font-bold uppercase tracking-tight">{outfit.name}</h3>
                  <p className="text-neon-blue/60 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">
                    {outfit.rarity} Set
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};
