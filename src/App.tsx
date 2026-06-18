import { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Mail, ExternalLink, MapPin, ChevronRight, ArrowRight, Award, Play } from "lucide-react";
import {
  SiReact, SiNodedotjs, SiDocker, SiFlutter, SiMongodb,
  SiExpress, SiFirebase, SiPython, SiCplusplus, SiC,
  SiJavascript, SiDart, SiHtml5, SiGithubactions,
  SiGooglecloud, SiGnubash, SiLinux, SiGithub,
} from "react-icons/si";

const queryClient = new QueryClient();

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98], delay }}
  >
    {children}
  </motion.div>
);

function Home() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.05], [1, 0.95]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
      {/* Navigation — Fix #4: safe-area-inset-top applied via CSS var for iPhone notch */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 px-6 flex justify-between items-center bg-background/70 backdrop-blur-xl border-b border-border/50"
        style={{ paddingTop: 'var(--nav-safe-top, 1rem)', paddingBottom: '1rem' }}
      >
        <span className="font-semibold text-sm tracking-tight z-50">Paul Babu</span>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
          <a href="#skills" className="hover:text-foreground transition-colors">Skills</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </div>

        {/* Fix #1 + #2: Hamburger with 44×44pt touch target and accessible focus ring */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="relative z-50 flex items-center justify-center min-w-[44px] min-h-[44px] md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md -mr-2"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
        >
          {/* The visual bars are centered inside the larger hit area */}
          <span className="flex flex-col justify-between w-5 h-3 pointer-events-none">
            <motion.span
              animate={isMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="w-full h-[1.5px] bg-foreground rounded-full origin-center"
            />
            <motion.span
              animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.15, ease: "easeInOut" }}
              className="w-full h-[1.5px] bg-foreground rounded-full origin-center"
            />
            <motion.span
              animate={isMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="w-full h-[1.5px] bg-foreground rounded-full origin-center"
            />
          </span>
        </button>

        {/* Mobile Navigation Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              className="fixed inset-0 top-0 left-0 w-screen h-screen bg-background/95 backdrop-blur-2xl z-40 flex flex-col justify-start px-8 space-y-6 md:hidden"
              style={{ paddingTop: 'calc(var(--nav-safe-top, 1rem) + 4rem)' }}
            >
              {[
                { href: "#about", label: "About" },
                { href: "#projects", label: "Projects" },
                { href: "#skills", label: "Skills" },
                { href: "#contact", label: "Contact" },
              ].map((link, idx) => (
                <motion.a
                  key={link.href}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35, ease: "easeOut" }}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-semibold tracking-tight text-foreground border-b border-border/40 pb-4 flex justify-between items-center group"
                >
                  {link.label}
                  <ChevronRight className="w-6 h-6 text-muted-foreground opacity-50 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[100dvh] flex flex-col justify-center px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <motion.div style={{ opacity, scale }} className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-muted-foreground font-medium tracking-wide text-sm mb-4 uppercase">Computer Science Engineering Student</p>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-semibold tracking-tighter text-foreground leading-[1.1] mb-6">
              Paul Babu.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed mb-10">
              Building AI-powered full-stack products with precision and purpose. Based in Kochi, Kerala.
            </p>
            {/* Fix #7: active:scale-95 for touch feedback on CTA buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a href="#projects" className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-foreground text-background font-medium hover:scale-105 active:scale-95 transition-transform">
                View Work
              </a>
              <a href="#contact" className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-secondary text-secondary-foreground font-medium hover:bg-secondary/80 active:scale-95 transition-all">
                Contact Me
              </a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-card">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_2fr] gap-12 md:gap-24">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground sticky top-24">About</h2>
          </FadeIn>
          <div className="space-y-12">
            <FadeIn delay={0.1}>
              <p className="text-2xl md:text-3xl leading-relaxed font-medium text-foreground">
                Computer Science undergraduate with hands-on experience developing AI-powered full-stack products using MERN, Flutter, Docker, and CI/CD pipelines. Looking to contribute to backend systems at a product-focused team.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="grid sm:grid-cols-2 gap-8 pt-8 border-t border-border">
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-4">Education</h3>
                  <div className="space-y-1">
                    <p className="font-medium">Viswajyothi College of Engineering and Technology</p>
                    <p className="text-muted-foreground">B.Tech Computer Science & Engineering</p>
                    <p className="text-sm text-muted-foreground">Sep 2024 – May 2028</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-4">Leadership</h3>
                  <div className="space-y-1">
                    <p className="font-medium">Tech Lead</p>
                    <p className="text-muted-foreground">FOSS VJCET Community</p>
                    <p className="text-sm text-muted-foreground">Jan 2026 – Present</p>
                    <p className="text-sm text-muted-foreground mt-2">Leading open-source workshops for 100+ student members.</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground mb-16">Featured Projects</h2>
        </FadeIn>

        <div className="space-y-12">
          {/* Project 1 */}
          <FadeIn>
            <div className="bg-card rounded-3xl p-8 md:p-12 border border-border/50 shadow-sm transition-all hover:shadow-md hover:border-primary/20 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="flex-1 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">2025</span>
                    <span className="text-sm text-muted-foreground">Browser Extension</span>
                  </div>
                  <h3 className="text-3xl font-semibold mb-3">SpamSnare</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                    Reduced spam/phishing risk by 70% using per-site disposable email aliases and LLM-powered verification. Engineered trap-based data breach attribution to pinpoint exact leak sources.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Award className="w-5 h-5 text-primary shrink-0" />
                      <a 
                        href="https://www.linkedin.com/posts/paulbabu05_saphackfest2025-sap-innovation-ugcPost-7359620300415660034-FCMG/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADuy1KQB_fMCsNojsnkl6BHsRR4OFIoNFJ4"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary hover:underline transition-colors flex items-center gap-1"
                      >
                        Top 70 Finalist at SAP Hackfest 2025 (5,000+ teams)
                        <ExternalLink className="w-3 h-3 text-muted-foreground" />
                      </a>
                    </div>
                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Award className="w-5 h-5 text-primary shrink-0" />
                      <a 
                        href="https://www.linkedin.com/posts/paulbabu05_ustsight3-techexpo-vjcet-ugcPost-7470785509921800192-VU1x/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADuy1KQB_fMCsNojsnkl6BHsRR4OFIoNFJ4"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary hover:underline transition-colors flex items-center gap-1"
                      >
                        Qualified for UST Sight 3.0 Finals
                        <ExternalLink className="w-3 h-3 text-muted-foreground" />
                      </a>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Node.js', 'Web Extension API', 'SAP HANA', 'Docker', 'AI/LLM'].map(t => (
                      <span key={t} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full font-medium">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              {/* Fix #7: active:scale-95 on all project action buttons for touch feedback */}
              <div className="flex flex-col sm:flex-row md:flex-col gap-3 min-w-[140px] shrink-0 justify-end w-full md:w-auto">
                <a href="https://youtu.be/EfcxkfpxS2k" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-secondary border border-border text-foreground font-medium hover:bg-secondary/80 active:scale-95 transition-all text-center w-full sm:w-auto md:w-full">
                  <Play className="w-4 h-4 fill-current" /> Demo Video
                </a>
                <a href="#" className="flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-foreground text-background font-medium hover:bg-foreground/90 active:scale-95 transition-all text-center w-full sm:w-auto md:w-full">
                  <SiGithub className="w-4 h-4" /> GitHub
                </a>
                <a href="#" className="flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-secondary border border-border text-foreground font-medium hover:bg-secondary/80 active:scale-95 transition-all text-center w-full sm:w-auto md:w-full">
                  <ExternalLink className="w-4 h-4" /> Docker
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Project 2 */}
          <FadeIn>
            <div className="bg-card rounded-3xl p-8 md:p-12 border border-border/50 shadow-sm transition-all hover:shadow-md hover:border-primary/20 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="flex-1 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold">2024</span>
                    <span className="text-sm text-muted-foreground">Full-Stack Web App</span>
                  </div>
                  <h3 className="text-3xl font-semibold mb-3">Open Recipe</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                    Social culinary platform featuring LLM-based recipe summarization, improvement suggestions, and vector-based semantic search. Includes robust JWT auth and RBAC.
                  </p>
                </div>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">Deployed with Docker + GitHub Actions CI/CD.</p>
                  <div className="flex flex-wrap gap-2">
                    {['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Docker', 'CI/CD'].map(t => (
                      <span key={t} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full font-medium">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row md:flex-col gap-3 min-w-[140px] shrink-0 justify-end w-full md:w-auto">
                <a href="#" className="flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-foreground text-background font-medium hover:bg-foreground/90 active:scale-95 transition-all text-center w-full sm:w-auto md:w-full">
                  <SiGithub className="w-4 h-4" /> GitHub
                </a>
                <a href="https://open-recipes.vercel.app" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-secondary border border-border text-foreground font-medium hover:bg-secondary/80 active:scale-95 transition-all text-center w-full sm:w-auto md:w-full">
                  <ExternalLink className="w-4 h-4" /> Live
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Project 3 */}
          <FadeIn>
            <div className="bg-card rounded-3xl p-8 md:p-12 border border-border/50 shadow-sm transition-all hover:shadow-md hover:border-primary/20 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="flex-1 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold">2024</span>
                    <span className="text-sm text-muted-foreground">Mobile App</span>
                  </div>
                  <h3 className="text-3xl font-semibold mb-3">GroupPay</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                    Real-time group expense tracking, splitting, and settlement with live sync across devices. Validated as a startup-ready concept for travel and shared-expense use cases.
                  </p>
                </div>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">Responsive UI targeting Android and iOS from a single codebase.</p>
                  <div className="flex flex-wrap gap-2">
                    {['Flutter', 'Firebase', 'Real-Time Sync', 'Cross-Platform'].map(t => (
                      <span key={t} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full font-medium">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row md:flex-col gap-3 min-w-[140px] shrink-0 justify-end w-full md:w-auto">
                <a href="#" className="flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-foreground text-background font-medium hover:bg-foreground/90 active:scale-95 transition-all text-center w-full sm:w-auto md:w-full">
                  <SiGithub className="w-4 h-4" /> GitHub
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-card">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_2fr] gap-12 md:gap-24">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground sticky top-24">Technical Arsenal</h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-16">
            <FadeIn delay={0.1}>
              <div className="space-y-6">
                <h3 className="font-semibold text-lg">Languages</h3>
                <div className="flex flex-wrap gap-3">
                  {['JavaScript', 'Python', 'C', 'C++', 'Java', 'Dart'].map(s => (
                    <span key={s} className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium shadow-sm hover:border-primary/30 transition-colors">{s}</span>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="space-y-6">
                <h3 className="font-semibold text-lg">Frontend</h3>
                <div className="flex flex-wrap gap-3">
                  {['React.js', 'HTML5', 'CSS3', 'Flutter', 'React Native'].map(s => (
                    <span key={s} className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium shadow-sm hover:border-primary/30 transition-colors">{s}</span>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="space-y-6">
                <h3 className="font-semibold text-lg">Backend & Data</h3>
                <div className="flex flex-wrap gap-3">
                  {['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Firebase', 'WebSockets', 'REST APIs'].map(s => (
                    <span key={s} className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium shadow-sm hover:border-primary/30 transition-colors">{s}</span>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="space-y-6">
                <h3 className="font-semibold text-lg">AI / ML & DevOps</h3>
                <div className="flex flex-wrap gap-3">
                  {['LLM Integration', 'Agentic AI', 'Vector DBs', 'Docker', 'CI/CD', 'Linux', 'GCP'].map(s => (
                    <span key={s} className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium shadow-sm hover:border-primary/30 transition-colors">{s}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Experience / Recognition */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground mb-16">Recognition</h2>
        </FadeIn>

        <div className="space-y-12">
          <FadeIn delay={0.1}>
            <div className="border-b border-border pb-12 flex flex-col md:flex-row gap-6 md:gap-12 md:items-baseline">
              <div className="w-32 shrink-0">
                <span className="text-muted-foreground font-mono text-sm">2025</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">National Grand Finalist, SAP Hackfest</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Top 70 out of 5,000+ teams. Recognized by SAP engineers for innovation in digital privacy using SAP HANA, Node.js, and Web Extensions.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="border-b border-border pb-12 flex flex-col md:flex-row gap-6 md:gap-12 md:items-baseline">
              <div className="w-32 shrink-0">
                <span className="text-muted-foreground font-mono text-sm">2024</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">7th Position, UST SIGHT 3.0</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nationally ranked at the Tech Expo hosted by UST Global in Trivandrum.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="border-b border-border pb-12 flex flex-col md:flex-row gap-6 md:gap-12 md:items-baseline">
              <div className="w-32 shrink-0">
                <span className="text-muted-foreground font-mono text-sm">2023</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">6th Rank, District IT Fair</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Web Designing category, Ernakulam District.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-foreground text-background">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter mb-6">Let's build<br />something great.</h2>
            {/* Fix #8: bumped opacity from /70 to /80 for better contrast ratio */}
            <p className="text-xl text-background/80 mb-12 max-w-md">
              Currently open for backend and full-stack software engineering internships or roles.
            </p>
            <a href="mailto:paulb.chavar@gmail.com" className="inline-flex items-center gap-2 text-xl font-medium border-b border-background/30 pb-1 hover:border-background active:opacity-80 transition-all">
              paulb.chavar@gmail.com <ArrowRight className="w-5 h-5" />
            </a>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="space-y-8 md:pl-12 md:border-l border-background/20">
              <div>
                <h4 className="text-sm font-semibold text-background/50 mb-3 uppercase tracking-wider">Social</h4>
                <div className="flex flex-col gap-3">
                  <a href="https://www.linkedin.com/in/paulbabu05/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-primary transition-colors font-medium">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg> LinkedIn
                  </a>
                  <a href="https://github.com/Paul-005" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-primary transition-colors font-medium">
                    <SiGithub className="w-5 h-5" /> GitHub
                  </a>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-background/50 mb-3 uppercase tracking-wider">Location</h4>
                <div className="flex items-center gap-3 font-medium">
                  <MapPin className="w-5 h-5" /> Kochi, Ernakulam, Kerala
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-background/50 mb-3 uppercase tracking-wider">Phone</h4>
                <div className="font-medium">
                  +91 8078726350
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
