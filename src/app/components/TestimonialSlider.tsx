import { useState, useEffect } from 'react';
import { GlassCard } from './GlassCard';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  image: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Michael Chen",
    role: "CEO, TechStart Inc.",
    image: "https://images.unsplash.com/photo-1630216041042-67405079c2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quote: "Working with this designer transformed our brand. The results exceeded every expectation."
  },
  {
    name: "Sarah Martinez",
    role: "Marketing Director, BrandFlow",
    image: "https://images.unsplash.com/photo-1585240975858-7264fd020798?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quote: "Incredible attention to detail and a perfect understanding of our vision. Highly recommended."
  },
  {
    name: "David Thompson",
    role: "Founder, CreativeHub",
    image: "https://images.unsplash.com/photo-1720805752653-10ddccea4c94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quote: "Fast, professional, and results-driven. This is design that actually converts."
  }
];

export function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <GlassCard hover className="p-12 md:p-16 relative overflow-hidden group">
            {/* Quote Mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="absolute top-8 right-8 text-9xl text-orange-500 leading-none"
            >
              "
            </motion.div>

            <div className="flex flex-col items-center text-center gap-8 relative z-10">
              {/* Image with glow */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-orange-500/30 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500" />
                <img
                  src={testimonials[current].image}
                  alt={testimonials[current].name}
                  className="relative w-24 h-24 rounded-full object-cover border-2 border-orange-500/50 group-hover:border-orange-500 transition-all duration-300"
                />
              </motion.div>

              {/* Quote */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl md:text-3xl text-white/90 italic leading-relaxed max-w-2xl"
              >
                "{testimonials[current].quote}"
              </motion.p>

              {/* Author */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-white font-semibold text-lg mb-1">{testimonials[current].name}</p>
                <p className="text-orange-500 text-sm">{testimonials[current].role}</p>
              </motion.div>
            </div>

            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-t from-orange-600/5 to-transparent" />
            </div>
          </GlassCard>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="flex justify-center gap-3 mt-8">
        {testimonials.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrent(index)}
            className="cursor-hover group relative"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <div
              className={`rounded-full transition-all duration-300 ${
                index === current
                  ? 'w-10 h-2.5 bg-gradient-to-r from-orange-600 to-orange-400'
                  : 'w-2.5 h-2.5 bg-white/30 group-hover:bg-white/50'
              }`}
            />
          </motion.button>
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 pointer-events-none">
        <motion.button
          onClick={() => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
          className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/50 hover:text-orange-500 hover:border-orange-500/50 transition-all cursor-hover pointer-events-auto"
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowRight className="w-5 h-5 rotate-180" />
        </motion.button>
        <motion.button
          onClick={() => setCurrent((prev) => (prev + 1) % testimonials.length)}
          className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/50 hover:text-orange-500 hover:border-orange-500/50 transition-all cursor-hover pointer-events-auto"
          whileHover={{ scale: 1.1, x: 5 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
}
