import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ParticleBackground } from '@/components/effects/ParticleBackground';
import { PerformanceGauge } from '@/components/dashboard/PerformanceGauge';
import { SparkLine } from '@/components/dashboard/SparkLine';
import { Shield, Lock, Eye, Users, CheckCircle, BarChart3, Calendar, Zap, ArrowRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0, 0, 0.2, 1] as const },
  }),
};

const metrics = [
  { label: 'Total Students', value: '2,847', spark: [40, 55, 48, 62, 58, 70, 65], color: '#5B6CFF', icon: Users },
  { label: 'Tasks Completed', value: '12,394', spark: [20, 35, 45, 42, 55, 60, 72], color: '#4DEEC8', icon: CheckCircle },
  { label: 'Attendance', value: '94.2%', spark: [90, 92, 88, 94, 91, 93, 94], color: '#5B6CFF', icon: BarChart3 },
  { label: 'Performance', value: 'A+', spark: [75, 78, 82, 80, 85, 88, 92], color: '#4DEEC8', icon: Zap },
];

const features = [
  { icon: BarChart3, title: 'Real-Time Analytics', desc: 'Track student performance with live dashboards and AI-powered insights.' },
  { icon: Shield, title: 'Privacy-First Design', desc: 'Student data stays private. Teachers see only what they need.' },
  { icon: Calendar, title: 'Smart Calendar', desc: 'Deadlines, events, and schedules in one intelligent calendar view.' },
  { icon: CheckCircle, title: 'Task Management', desc: 'Assign, track, and complete tasks with priority-based workflows.' },
];

const Index = () => {
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.6]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ParticleBackground count={50} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <motion.div style={{ y: bgY, opacity: bgOpacity }} className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px]" />
        </motion.div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
            <PerformanceGauge value={87} size={200} label="Class Average" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-display text-4xl sm:text-5xl lg:text-7xl font-extrabold mt-8 leading-tight"
          >
            Smarter Learning.{' '}
            <span className="text-gradient-accent">Better Outcomes.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto mt-6"
          >
            Track, analyze, and improve student performance in real-time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => navigate('/login')}
              className="group relative px-8 py-4 rounded-xl gradient-coral text-primary-foreground font-display font-bold text-lg shadow-lg glow-coral hover:scale-105 transition-transform duration-300 flex items-center gap-2 overflow-hidden"
            >
              <span className="relative z-10">Start Managing Smarter</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
              />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
            className="font-display text-3xl sm:text-4xl font-bold text-center mb-4"
          >
            Student Metrics <span className="text-gradient-primary">Overview</span>
          </motion.h2>
          <motion.p
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={1}
            className="text-muted-foreground text-center mb-12 max-w-lg mx-auto"
          >
            Real-time insights at a glance with live sparkline analytics.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i + 2}
                whileHover={{ scale: 1.04, boxShadow: `0 0 30px ${m.color}22` }}
                className="glass-card rounded-2xl p-6 group cursor-default transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl" style={{ background: `${m.color}15` }}>
                    <m.icon className="w-5 h-5" style={{ color: m.color }} />
                  </div>
                  <SparkLine data={m.spark} color={m.color} />
                </div>
                <p className="text-2xl font-bold font-display text-foreground">{m.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{m.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
            className="font-display text-3xl sm:text-4xl font-bold text-center mb-12"
          >
            Powerful <span className="text-gradient-accent">Features</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i}
                className="glass-card rounded-2xl p-8 group hover:glow-primary transition-all duration-500"
              >
                <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
          >
            <div className="inline-flex p-4 rounded-2xl bg-accent/10 mb-6">
              <Shield className="w-10 h-10 text-accent" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Your Data. <span className="text-gradient-accent">Your Control.</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-12">
              Built with privacy at the core. Student data is encrypted, isolated, and never shared without consent.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Lock, title: 'Encrypted Data', desc: 'End-to-end encryption for all student records' },
              { icon: Eye, title: 'Access Control', desc: 'Role-based permissions for teachers and students' },
              { icon: Shield, title: 'Private Tasks', desc: 'Student tasks and notes visible only to them' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i + 1}
                className="glass-card rounded-2xl p-6 hover:glow-accent transition-all duration-500"
              >
                <item.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                <h3 className="font-display font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-20 px-4 mb-10">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp} custom={0}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
            Ready to Transform <span className="text-gradient-primary">Education?</span>
          </h2>
          <button
            onClick={() => navigate('/login')}
            className="group relative px-10 py-4 rounded-xl gradient-coral text-primary-foreground font-display font-bold text-lg shadow-lg glow-coral hover:scale-105 transition-transform duration-300 overflow-hidden"
          >
            <span className="relative z-10">Start Managing Smarter</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
            />
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border py-8 px-4 text-center">
        <p className="text-sm text-muted-foreground">© 2026 EduPulse. Smarter Learning. Better Outcomes.</p>
      </footer>
    </div>
  );
};

export default Index;
