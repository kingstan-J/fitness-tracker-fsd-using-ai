import { Link } from 'react-router-dom';
import { Activity, Shield, Award, Zap, ChevronRight, PlayCircle, BarChart3, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const features = [
    { 
      icon: <BarChart3 className="text-primary-500" />, 
      title: 'Real-time Analytics', 
      description: 'Track your calories, distance, and duration with beautiful dynamic charts.' 
    },
    { 
      icon: <Activity className="text-emerald-500" />, 
      title: 'Multi-Sport Support', 
      description: 'From Yoga to Cycling, track every activity type with specialized metrics.' 
    },
    { 
      icon: <Award className="text-orange-500" />, 
      title: 'Goal Oriented', 
      description: 'Set weekly targets and earn badges as you reach your fitness milestones.' 
    },
    { 
      icon: <Shield className="text-blue-500" />, 
      title: 'Secure Data', 
      description: 'Your fitness data is encrypted and private, accessible only by you.' 
    }
  ];

  const testimonials = [
    { name: 'Alex Johnson', role: 'Marathon Runner', text: 'The best tracker I have used. The UI is just gorgeous and so intuitive!' },
    { name: 'Sarah Miller', role: 'Yoga Instructor', text: 'Setting weekly goals has completely changed my consistency. Highly recommend!' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className="text-2xl font-black tracking-tighter">FitTrack</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="font-bold text-sm hover:text-primary-600 transition-colors">Login</Link>
            <Link to="/register" className="bg-primary-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-primary-500/30 hover:bg-primary-700 transition-all active:scale-95">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800 text-primary-600 text-sm font-bold">
              <Zap size={16} />
              <span>THE NEXT GENERATION OF FITNESS</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
              Unlock Your <span className="text-primary-600">Peak Potential</span> Today.
            </h1>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl">
              Track every workout, analyze your progress with professional metrics, and reach your fitness goals faster with FitTrack's beautiful interface.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/register" className="flex items-center gap-3 px-8 py-4 bg-primary-600 text-white rounded-[2rem] font-bold text-lg shadow-2xl shadow-primary-500/40 hover:bg-primary-700 hover:-translate-y-1 transition-all">
                Start Tracking Free
                <ChevronRight size={20} />
              </Link>
              <button className="flex items-center gap-3 px-8 py-4 bg-gray-100 dark:bg-gray-800 rounded-[2rem] font-bold text-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-all">
                <PlayCircle size={20} />
                Watch Demo
              </button>
            </div>
            <div className="flex items-center gap-4 pt-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-4 border-white dark:border-gray-950 bg-gray-200 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-primary-500 to-blue-500"></div>
                  </div>
                ))}
              </div>
              <p className="text-sm font-bold text-gray-500 dark:text-gray-400">Join 10k+ active fitness enthusiasts</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="relative z-10 p-1 bg-gradient-to-br from-primary-400 to-blue-600 rounded-[3rem] shadow-[0_45px_70px_-15px_rgba(59,130,246,0.3)]">
              <div className="bg-white dark:bg-gray-900 rounded-[2.9rem] overflow-hidden p-4">
                <div className="h-[400px] w-full bg-gray-50 dark:bg-gray-800 rounded-[2rem] flex flex-col items-center justify-center gap-8 px-10 text-center">
                  <div className="w-24 h-24 bg-primary-100 dark:bg-primary-900/30 rounded-3xl flex items-center justify-center text-primary-600">
                    <Activity size={48} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black mb-2">Beautiful Analytics</h3>
                    <p className="text-gray-500">Professional charts and metrics to help you understand your performance like never before.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-400 opacity-20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-400 opacity-20 rounded-full blur-3xl animate-pulse"></div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl font-black">All the tools to crush your goals.</h2>
            <p className="text-gray-500 font-medium">Simple yet powerful features designed to help you stay motivated and track your progress accurately.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 hover:shadow-2xl hover:shadow-primary-500/5 hover:-translate-y-2 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-gray-900 flex items-center justify-center mb-6 shadow-inner">
                  {f.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{f.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-black mb-6">Loved by thousands of athletes worldwide.</h2>
              <div className="space-y-8">
                {testimonials.map((t, i) => (
                  <div key={i} className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800">
                    <p className="text-lg font-medium italic mb-6">"{t.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary-600"></div>
                      <div>
                        <p className="font-bold">{t.name}</p>
                        <p className="text-sm text-gray-500">{t.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative group cursor-pointer overflow-hidden rounded-[3rem]">
              <div className="h-[500px] w-full bg-gradient-to-br from-primary-600 to-blue-800 flex items-center justify-center p-12 text-center text-white">
                <div className="scale-125 group-hover:scale-150 transition-transform duration-700">
                  <PlayCircle size={64} fill="white" className="text-primary-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="py-20 px-6 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto text-center space-y-10">
          <h2 className="text-4xl font-black">Ready to change your life?</h2>
          <Link to="/register" className="inline-flex items-center gap-3 px-10 py-5 bg-primary-600 text-white rounded-[2rem] font-bold text-xl shadow-2xl shadow-primary-500/40 hover:bg-primary-700 hover:-translate-y-1 transition-all active:scale-95">
            Join FitTrack Now
            <ChevronRight size={24} />
          </Link>
          <div className="pt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 text-left border-t border-gray-50 dark:border-gray-900 pt-10">
            <div className="space-y-4">
              <p className="font-bold">Product</p>
              <nav className="flex flex-col gap-2 text-sm text-gray-500">
                <a href="#">Features</a>
                <a href="#">Pricing</a>
                <a href="#">Mobile App</a>
              </nav>
            </div>
            <div className="space-y-4">
              <p className="font-bold">Support</p>
              <nav className="flex flex-col gap-2 text-sm text-gray-500">
                <a href="#">Help Center</a>
                <a href="#">Contact Us</a>
                <a href="#">Status</a>
              </nav>
            </div>
            <div className="space-y-4">
              <p className="font-bold">Company</p>
              <nav className="flex flex-col gap-2 text-sm text-gray-500">
                <a href="#">About Us</a>
                <a href="#">Careers</a>
                <a href="#">Blog</a>
              </nav>
            </div>
            <div className="space-y-4">
              <p className="font-bold">Legal</p>
              <nav className="flex flex-col gap-2 text-sm text-gray-500">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Cookie Policy</a>
              </nav>
            </div>
          </div>
          <div className="pt-10 text-center text-sm text-gray-400">
            © 2026 FitTrack. All rights reserved. Built with passion by Antigravity.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
