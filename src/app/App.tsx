import { motion, useScroll, useTransform } from 'motion/react';
import { Navbar } from './components/Navbar';
import { GlassCard } from './components/GlassCard';
import { GlassButton } from './components/GlassButton';
import { TestimonialSlider } from './components/TestimonialSlider';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { FloatingElements } from './components/FloatingElements';
import { MagneticButton } from './components/MagneticButton';
import { ParallaxSection } from './components/ParallaxSection';
import { SectionTransition } from './components/SectionTransition';
import { AnimatedText } from './components/AnimatedText';
import { Preloader } from './components/Preloader';
import { Logo } from './components/Logo';
import { useRef } from 'react';
import {
  Sparkles,
  Target,
  Zap,
  Palette,
  Share2,
  Layout,
  Lightbulb,
  ArrowRight,
  Mail,
  Phone,
  Instagram,
  MessageCircle,
  TrendingUp,
  Users,
  Clock
} from 'lucide-react';

const projects = [
  {
    title: "Brand Identity System",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1763705857736-2b4f16a33758?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    title: "Product Packaging",
    category: "Packaging Design",
    image: "https://images.unsplash.com/photo-1614036634955-ae5e90f9b9eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    title: "Editorial Design",
    category: "Print Design",
    image: "https://images.unsplash.com/photo-1590102426275-8d1c367070d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    title: "Luxury Brand Campaign",
    category: "Creative Direction",
    image: "https://images.unsplash.com/photo-1759563874672-e7dfb1ca3f73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    title: "Visual Identity",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1624351137372-e0bd64acbc71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    title: "Brand Guidelines",
    category: "Brand Strategy",
    image: "https://images.unsplash.com/photo-1590102425828-07f1fa2ed1f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  }
];

const services = [
  {
    icon: Palette,
    title: "Branding",
    description: "Identity systems that make lasting impressions"
  },
  {
    icon: Share2,
    title: "Social Media Design",
    description: "Content that stops the scroll and drives engagement"
  },
  {
    icon: Layout,
    title: "UI/UX",
    description: "Interfaces designed for conversion and delight"
  },
  {
    icon: Lightbulb,
    title: "Creative Direction",
    description: "Strategic vision that elevates your entire brand"
  }
];

const processSteps = [
  { title: "Discover", icon: Target },
  { title: "Design", icon: Palette },
  { title: "Refine", icon: Sparkles },
  { title: "Deliver", icon: Zap }
];

export default function App() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <>
      {/* Preloader */}
      <Preloader />

      <div className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden">
        {/* Custom Cursor */}
        <CustomCursor />

        {/* Scroll Progress */}
        <ScrollProgress />

        {/* Floating Background Elements */}
        <FloatingElements />

        <Navbar />

      {/* Grain texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-10 opacity-[0.03]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
        }}
      />

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        id="hero"
        className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-24"
        style={{ opacity: heroOpacity }}
      >
        {/* Dynamic Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-orange-600/20 rounded-full blur-[120px]"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-orange-400/15 rounded-full blur-[120px]"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.15, 0.3, 0.15],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[100px]"
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </div>

        <motion.div
          style={{ scale: heroScale }}
          className="relative z-20 text-center max-w-6xl"
        >
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] mb-8 tracking-tight leading-none">
            <AnimatedText
              text="Design That"
              className="block"
              delay={0.3}
            />
            <div className="block">
              <AnimatedText
                text="Demands "
                className="inline-block"
                delay={0.5}
              />
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="inline-block bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent animate-glow"
              >
                Attention.
              </motion.span>
            </div>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-xl md:text-3xl text-white/60 mb-16 max-w-3xl mx-auto leading-relaxed"
          >
            I create visuals that make brands{' '}
            <span className="text-white/90">impossible to ignore.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-wrap gap-6 justify-center items-center"
          >
            <MagneticButton
              strength={0.4}
              className="px-10 py-5 rounded-full bg-gradient-to-r from-orange-600 to-orange-400 text-white text-lg border border-orange-500/50 transition-all duration-300 hover:shadow-[0_0_60px_rgba(255,106,0,0.6)] hover:scale-105"
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Work
            </MagneticButton>
            <MagneticButton
              strength={0.3}
              className="px-10 py-5 rounded-full bg-white/5 backdrop-blur-xl text-white text-lg border border-white/20 transition-all duration-300 hover:bg-white/10 hover:border-orange-500/50 hover:shadow-[0_0_40px_rgba(255,106,0,0.3)]"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Hire Me
            </MagneticButton>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-2 text-white/40"
            >
              <span className="text-sm uppercase tracking-widest">Scroll</span>
              <ArrowRight className="w-5 h-5 rotate-90" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Featured Work Section */}
      <section id="work" className="relative py-32 px-6 overflow-hidden">
        {/* Background accent */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto relative z-10">
          <SectionTransition>
            <div className="text-center mb-20">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="inline-block mb-6"
              >
                <span className="px-6 py-2 rounded-full bg-white/5 border border-orange-500/30 text-orange-500 text-sm backdrop-blur-xl">
                  ★ Selected Projects
                </span>
              </motion.div>
              <h2 className="text-6xl md:text-7xl mb-6 bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                Featured Work
              </h2>
              <p className="text-white/50 text-xl max-w-2xl mx-auto">
                Projects that drove real results and exceeded expectations
              </p>
            </div>
          </SectionTransition>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                viewport={{ once: true, margin: '-50px' }}
                className={`${index === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="h-full"
                >
                  <GlassCard hover className="group cursor-hover h-full overflow-hidden relative">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      {/* Image */}
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.7 }}
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

                      {/* Glow Effect */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="absolute inset-0 bg-gradient-to-t from-orange-600/30 to-transparent" />
                      </div>

                      {/* Content */}
                      <div className="absolute inset-0 p-8 flex flex-col justify-end">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                          className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500"
                        >
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-px bg-orange-500" />
                            <p className="text-orange-500 text-sm uppercase tracking-wider">
                              {project.category}
                            </p>
                          </div>
                          <h3 className="text-2xl md:text-3xl mb-2 text-white">{project.title}</h3>
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            whileHover={{ opacity: 1, height: 'auto' }}
                            className="overflow-hidden"
                          >
                            <p className="text-white/60 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                              View Project →
                            </p>
                          </motion.div>
                        </motion.div>
                      </div>

                      {/* Corner Badge */}
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="w-10 h-10 rounded-full bg-orange-500/20 backdrop-blur-xl border border-orange-500/50 flex items-center justify-center">
                          <ArrowRight className="w-5 h-5 text-orange-500 -rotate-45" />
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* View All Projects CTA */}
         <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.6 }}
  viewport={{ once: true }}
  className="text-center mt-16"
>
  <a
    href="https://drive.google.com/drive/folders/1g4Ri4qOwtx6WvEvziS51DjLqQCLiHdYe?usp=sharing"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white hover:bg-white/10 transition-all duration-300 group"
  >
    View All Projects
    <span className="group-hover:translate-x-1 transition">→</span>
  </a>
</motion.div>
        </div>
      </section>

      {/* Bold Statement Divider */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl mb-8 leading-tight">
              Design is not just about{' '}
              <span className="bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
                aesthetics
              </span>
              <br />
              It's about{' '}
              <span className="bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
                results.
              </span>
            </h2>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">
              Every pixel, every interaction, every color choice is driven by strategy and purpose.
            </p>
          </motion.div>
        </div>

        {/* Decorative line */}
        <div className="max-w-4xl mx-auto mt-16">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"
          />
        </div>
      </section>

      {/* Credibility Strip */}
      <section className="relative py-32 px-6 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[120px]"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {[
              { icon: Clock, value: "5+", label: "Years Experience", sublabel: "Crafting Visual Excellence", color: "from-orange-600 to-orange-400" },
              { icon: TrendingUp, value: "120+", label: "Projects Completed", sublabel: "Across Multiple Industries", color: "from-orange-500 to-orange-300" },
              { icon: Users, value: "50+", label: "Happy Clients", sublabel: "Worldwide Partnerships", color: "from-orange-600 to-yellow-400" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                viewport={{ once: true, margin: '-50px' }}
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <GlassCard hover className="p-12 text-center group relative overflow-hidden h-full">
                    {/* Icon */}
                    <motion.div
                      className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-orange-600 to-orange-400 flex items-center justify-center"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <stat.icon className="w-8 h-8 text-white" />
                    </motion.div>

                    {/* Value */}
                    <div className={`text-7xl md:text-8xl bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-4 transition-all duration-500 group-hover:scale-110`}>
                      {stat.value}
                    </div>

                    {/* Label */}
                    <div className="text-xl text-white mb-2 font-medium">{stat.label}</div>
                    <div className="text-sm text-white/50">{stat.sublabel}</div>

                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                      <div className="absolute inset-0 bg-gradient-to-t from-orange-600/10 to-transparent" />
                    </div>
                  </GlassCard>
                </motion.div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-6 overflow-hidden">
        {/* Background accent */}
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl mb-4">About Me</h2>
            <p className="text-white/60 text-lg">The story behind the work</p>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {/* Image Side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <GlassCard className="overflow-hidden relative group">
                <img
                  src="https://images.unsplash.com/photo-1768471125958-78556538fadc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Designer portrait"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </GlassCard>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <GlassCard className="p-6 text-center">
                  <div className="text-3xl text-orange-500 mb-2">120+</div>
                  <div className="text-sm text-white/60">Projects</div>
                </GlassCard>
                <GlassCard className="p-6 text-center">
                  <div className="text-3xl text-orange-500 mb-2">15+</div>
                  <div className="text-sm text-white/60">Industries</div>
                </GlassCard>
              </div>
            </motion.div>

            {/* Content Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Main Description */}
              <div>
                <h3 className="text-3xl md:text-4xl mb-6 leading-tight">
                  I design visuals that don't just{' '}
                  <span className="bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
                    look good
                  </span>{' '}
                  — they{' '}
                  <span className="bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
                    perform.
                  </span>
                </h3>
                <p className="text-lg text-white/70 leading-relaxed mb-6">
                  With over 5 years of experience, I've helped brands transform their visual identity into powerful
                  conversion engines. Every project is an opportunity to blend creativity with data-driven strategy.
                </p>
                <p className="text-lg text-white/70 leading-relaxed">
                  My approach is simple: understand the goal, design with purpose, and deliver results that exceed
                  expectations. No fluff, no compromises — just design that works.
                </p>
              </div>

              {/* Core Strengths */}
              <div className="space-y-4">
                {[
                  { icon: Target, title: "Strategy-Driven Design", desc: "Every decision backed by research and goals" },
                  { icon: Zap, title: "Fast Execution", desc: "Quality delivered on time, every time" },
                  { icon: Sparkles, title: "Conversion-Focused", desc: "Design that drives measurable results" }
                ].map((item, index) => (
                  <GlassCard key={index} hover className="p-6 group">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-orange-600 to-orange-400 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                        <item.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg text-white mb-1">{item.title}</h4>
                        <p className="text-white/60 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Skills & Tools */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-12">
              <h3 className="text-2xl mb-8 text-center">Tools & Expertise</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {[
                  "Photoshop",
                  "Illustrator",
                  "Figma",
                  "After Effects",
                  "InDesign",
                  "Blender",
                  "Premiere Pro",
                  "XD",
                  "Sketch",
                  "Webflow",
                  "Framer",
                  "Procreate"
                ].map((tool, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.03,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                    viewport={{ once: true }}
                    whileHover={{
                      scale: 1.1,
                      y: -5,
                      transition: { duration: 0.2 },
                    }}
                    className="flex items-center justify-center px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/50 hover:bg-gradient-to-br hover:from-orange-500/10 hover:to-transparent transition-all duration-300 text-sm text-white/70 hover:text-orange-500 cursor-hover relative group"
                  >
                    <span className="relative z-10">{tool}</span>
                    <motion.div
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-600/20 to-orange-400/20 opacity-0 group-hover:opacity-100"
                      initial={false}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Personal Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-20 text-center max-w-4xl mx-auto"
          >
            <div className="relative">
              <div className="text-6xl text-orange-500/20 mb-4">"</div>
              <p className="text-2xl md:text-3xl text-white/90 italic leading-relaxed mb-6">
                Great design isn't about following trends. It's about creating timeless solutions that solve real problems
                and deliver tangible value.
              </p>
              <div className="h-1 w-20 bg-gradient-to-r from-orange-600 to-orange-400 mx-auto rounded-full" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl mb-4">Services</h2>
            <p className="text-white/60 text-lg">What I bring to the table</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <GlassCard hover className="p-8 h-full">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-orange-600 to-orange-400 flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl mb-3">{service.title}</h3>
                  <p className="text-white/60 leading-relaxed">{service.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl mb-4">Client Stories</h2>
            <p className="text-white/60 text-lg">What people say about working with me</p>
          </motion.div>

          <TestimonialSlider />
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl mb-4">Process</h2>
            <p className="text-white/60 text-lg">How I work</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <GlassCard className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-orange-600 to-orange-400 flex items-center justify-center mb-4">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl">{step.title}</h3>
                </GlassCard>
                {index < processSteps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-1/2 -right-8 -translate-y-1/2 text-orange-500/50 w-6 h-6" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="contact" className="relative py-32 px-6 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-orange-600/15 rounded-full blur-[120px]"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <SectionTransition>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="inline-block mb-8"
            >
              <span className="px-6 py-2 rounded-full bg-white/5 border border-orange-500/30 text-orange-500 text-sm backdrop-blur-xl">
                ✉ Get In Touch
              </span>
            </motion.div>

            <h2 className="text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight">
              Let's Build Something
              <br />
              <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent">
                Extraordinary.
              </span>
            </h2>
            <p className="text-2xl text-white/60 mb-16 max-w-3xl mx-auto">
              Ready to transform your vision into reality? Let's create something that stands out.
            </p>

            {/* Quick Contact Options */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16">
              {[
                { icon: Mail, label: "Email", value: "", href: "akashnairr2003@gmail.com.com" },
                { icon: Phone, label: "Phone", value: "", href: "tel:+9188849330" },
                { icon: Instagram, label: "Instagram", value: "@justakashh._", href: "https://www.instagram.com/justakashh._?igsh=cGNoejRib3h0YWY1" },
                { icon: MessageCircle, label: "WhatsApp", value: "Chat Now", href: "https://wa.me/qr/C42Y2WZR5UYWD1" }
              ].map((contact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <motion.a
                    href={contact.href}
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <GlassCard hover className="p-6 cursor-hover h-full group">
                      <motion.div
                        className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-orange-600 to-orange-400 flex items-center justify-center"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <contact.icon className="w-7 h-7" />
                      </motion.div>
                      <p className="text-white/50 text-xs mb-1 uppercase tracking-wider">{contact.label}</p>
                      <p className="text-white text-sm group-hover:text-orange-500 transition-colors">{contact.value}</p>
                    </GlassCard>
                  </motion.a>
                </motion.div>
              ))}
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-12 max-w-3xl mx-auto">
                <h3 className="text-2xl mb-8">Send Me a Message</h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300 cursor-none"
                    />
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300 cursor-none"
                    />
                  </div>
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="text"
                    placeholder="Project Budget"
                    className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300 cursor-none"
                  />
                  <motion.textarea
                    whileFocus={{ scale: 1.02 }}
                    rows={5}
                    placeholder="Tell me about your project, goals, and timeline..."
                    className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300 resize-none cursor-none"
                  />
                  <MagneticButton
                    strength={0.3}
                    className="w-full px-10 py-5 rounded-full bg-gradient-to-r from-orange-600 to-orange-400 text-white text-lg border border-orange-500/50 transition-all duration-300 hover:shadow-[0_0_60px_rgba(255,106,0,0.6)] hover:scale-105 flex items-center justify-center gap-3"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-5 h-5" />
                  </MagneticButton>
                </form>
              </GlassCard>
            </motion.div>

            {/* Alternative CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="mt-16"
            >
              <p className="text-white/40 text-sm mb-4">Prefer a quick chat?</p>
              <div className="flex flex-wrap justify-center gap-4">
                <MagneticButton
                  strength={0.2}
                  className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-orange-500/30 transition-all duration-300 text-sm"
                >
                  Schedule a Call
                </MagneticButton>
                <MagneticButton
                  strength={0.2}
                  className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-orange-500/30 transition-all duration-300 text-sm"
                >
                  View Pricing
                </MagneticButton>
              </div>
            </motion.div>
          </SectionTransition>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="mb-4">
                <Logo size="md" />
              </div>
              <p className="text-white/50 text-sm leading-relaxed">
                Professional graphic designer crafting premium visual experiences that drive results.
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-white/80 mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
              <div className="space-y-2">
                {['Work', 'About', 'Services', 'Contact'].map((link, index) => (
                  <motion.button
                    key={index}
                    onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                    className="block text-white/50 hover:text-orange-500 transition-colors text-sm cursor-hover"
                    whileHover={{ x: 5 }}
                  >
                    {link}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Social */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-white/80 mb-4 uppercase text-sm tracking-wider">Connect</h4>
              <div className="flex gap-3">
                {[Instagram, Mail, MessageCircle, Phone].map((Icon, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.4 }}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-orange-500 hover:border-orange-500/50 transition-all cursor-hover"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2026 All rights reserved. Designed with precision and passion.
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-white/40 text-sm flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-orange-500" />
              Crafted for Impact
            </motion.p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-orange-600 to-orange-400 text-white flex items-center justify-center cursor-hover shadow-[0_0_30px_rgba(255,106,0,0.4)] hover:shadow-[0_0_50px_rgba(255,106,0,0.6)] transition-shadow"
        whileHover={{ scale: 1.1, rotate: 360 }}
        transition={{ duration: 0.3 }}
      >
        <ArrowRight className="w-6 h-6 -rotate-90" />
      </motion.button>
    </div>
    </>
  );
}