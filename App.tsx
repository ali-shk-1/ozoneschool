import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight, 
  Star,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  BookOpen,
  GraduationCap,
  Users,
  Award,
  Globe,
  Compass,
  Trophy,
  Rocket,
  Palette,
  Music,
  Heart
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Campuses', href: '#campuses' },
    { name: 'Programs', href: '#programs' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-3 glass shadow-xl border-b border-blue-100/30' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-11 h-11 bg-blue-700 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-blue-200 transition-transform group-hover:rotate-12">
            O
          </div>
          <span className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-800">
            Ozone<span className="text-blue-700">School</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-bold text-slate-600 hover:text-blue-700 transition-colors uppercase tracking-widest relative group">
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all group-hover:w-full"></span>
            </a>
          ))}
          <a href="#admissions" className="bg-blue-700 text-white px-7 py-3 rounded-full font-bold hover:bg-blue-800 hover:shadow-2xl hover:shadow-blue-200 transition-all active:scale-95 flex items-center gap-2">
            Enroll Now <ArrowRight size={18} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-slate-800 p-2">
          {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 glass border-b border-blue-100 overflow-hidden shadow-2xl"
          >
            <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-xl font-bold text-slate-800 hover:text-blue-700 border-b border-slate-100 pb-2"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#admissions" 
                onClick={() => setIsMenuOpen(false)}
                className="bg-blue-700 text-white px-6 py-4 rounded-2xl font-bold text-center text-lg"
              >
                Enroll Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          src="https://images.unsplash.com/photo-1541339907198-e08756eaa589?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Campus"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/60 to-transparent"></div>
      </div>

      {/* Floating Shapes */}
      <motion.div 
        animate={{ y: [0, -40, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-1/4 right-1/4 w-20 h-20 border-4 border-yellow-400 rounded-full opacity-20 hidden md:block"
      ></motion.div>
      <motion.div 
        animate={{ x: [0, 30, 0], rotate: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-1/4 right-1/3 w-16 h-16 bg-teal-400/20 rounded-2xl rotate-45 hidden md:block"
      ></motion.div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-block px-5 py-2 bg-yellow-400 text-blue-900 text-xs font-black rounded-full mb-6 uppercase tracking-[0.2em]"
            >
              Excellence Since 1995
            </motion.span>
            <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.95] mb-6">
              Welcome to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-200">Ozone School</span> System
            </h1>
            <p className="text-lg md:text-2xl text-blue-100 mb-10 leading-relaxed font-medium max-w-xl">
              Shaping future leaders through quality education, character building, and innovative global learning environments.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <a href="#admissions" className="bg-white text-blue-900 px-10 py-5 rounded-2xl font-black text-lg hover:bg-yellow-400 hover:shadow-2xl hover:shadow-yellow-400/30 transition-all flex items-center justify-center gap-3 active:scale-95 group">
                Enroll Now <Rocket className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
              <a href="#campuses" className="bg-blue-700/30 backdrop-blur-md border-2 border-white/20 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-white/10 transition-all flex items-center justify-center">
                Explore Campuses
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 md:left-auto md:right-10 md:translate-x-0 hidden lg:block"
      >
        <div className="glass p-8 rounded-[40px] border border-white/30 shadow-2xl flex items-center gap-6 max-w-sm">
          <div className="w-16 h-16 bg-blue-700 rounded-3xl flex items-center justify-center text-white shadow-xl">
            <GraduationCap size={32} />
          </div>
          <div>
            <div className="text-blue-700 font-black text-2xl">10,000+</div>
            <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Happy Graduates</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[50px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(30,64,175,0.2)]">
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200" 
                alt="Students in Class"
                className="w-full aspect-square object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 z-20 w-72 h-72 bg-teal-500 rounded-[40px] shadow-3xl p-10 text-white flex flex-col justify-center border-8 border-white">
              <h3 className="text-6xl font-black mb-2">25+</h3>
              <p className="text-xl font-bold opacity-90 leading-tight">Years of Academic Innovation</p>
            </div>
            <div className="absolute -top-10 -right-10 z-0 w-64 h-64 bg-yellow-400 rounded-full blur-3xl opacity-20"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full font-black text-xs uppercase tracking-widest mb-8">
              <Compass size={14} /> Our Mission
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.1] mb-8">
              Nurturing Minds, <br />
              <span className="text-blue-700">Building Characters.</span>
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Ozone School System is dedicated to nurturing young minds through academic excellence, character building, and innovative learning environments that prepare students for the 21st century.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              {[
                { title: 'Global Curriculum', desc: 'International standards with local values.', icon: <Globe className="text-teal-500" /> },
                { title: 'STEM Labs', desc: 'Advanced robotics and science labs.', icon: <Rocket className="text-blue-600" /> },
                { title: 'Arts & Culture', desc: 'Developing creative and expressive skills.', icon: <Palette className="text-yellow-500" /> },
                { title: 'Sports Academy', desc: 'Elite physical training and facilities.', icon: <Trophy className="text-orange-500" /> },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 text-lg">{item.title}</h4>
                    <p className="text-slate-500 text-sm font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all flex items-center gap-3">
              Learn More About Us <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Campuses = () => {
  const campuses = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    name: `Ozone Campus ${i + 1}`,
    location: `${['Main Road', 'Garden Town', 'City Center', 'North Wing'][i % 4]}, Sector ${i + 1}`,
    image: `https://images.unsplash.com/photo-${[
      '1497633762265-9d179a990aa6',
      '1509062522246-3755977927d7',
      '1511629091441-ee46146481b6',
      '1523050853023-8c2d27443ef8',
      '1546410531-bb4caa19d03d'
    ][i % 5]}?auto=format&fit=crop&q=80&w=600`
  }));

  return (
    <section id="campuses" className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-700 font-black uppercase tracking-widest text-sm mb-4 block">Regional Presence</span>
            <h2 className="text-5xl font-black text-slate-900 mb-6">Our 10 Branches</h2>
            <p className="text-slate-600 text-xl font-medium">Strategic locations across the city providing accessible and world-class education for every neighborhood.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {campuses.map((campus, idx) => (
            <motion.div
              key={campus.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[30px] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-200 transition-all duration-300 group cursor-pointer border border-transparent hover:border-blue-100 p-3"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-5">
                <img src={campus.image} alt={campus.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur text-[10px] font-black uppercase tracking-tighter rounded-full text-blue-700">
                  Branch {campus.id}
                </div>
              </div>
              <div className="px-3 pb-4">
                <h3 className="text-lg font-black text-slate-900 mb-1 group-hover:text-blue-700 transition-colors">{campus.name}</h3>
                <p className="text-slate-500 text-xs flex items-center gap-1 font-bold">
                  <MapPin size={12} className="text-teal-500" /> {campus.location}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between">
                  <span className="text-[10px] font-black text-blue-600 uppercase">View Details</span>
                  <div className="w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                    <ArrowRight size={12} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AcademicPrograms = () => {
  const programs = [
    { title: 'Pre-School Program', age: '3-5 Years', desc: 'Play-based learning focusing on social, emotional and motor development.', icon: <Palette className="text-yellow-500" /> },
    { title: 'Primary Education', age: '6-10 Years', desc: 'Building strong foundations in core subjects with creative methodologies.', icon: <BookOpen className="text-teal-500" /> },
    { title: 'Secondary Education', age: '11-14 Years', desc: 'Comprehensive academic rigor combined with leadership development.', icon: <Compass className="text-blue-600" /> },
    { title: 'O-Level / Matric', age: '15-17 Years', desc: 'Intensive preparation for board exams with career counseling.', icon: <GraduationCap className="text-blue-800" /> },
  ];

  return (
    <section id="programs" className="py-32 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-blue-700 font-black uppercase tracking-widest text-sm mb-4 block">Curriculum</span>
            <h2 className="text-5xl font-black text-slate-900">Academic Programs</h2>
          </div>
          <p className="text-slate-500 text-lg font-medium max-w-sm">Tailored learning paths designed to empower every stage of a student's journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, rotateY: 20 }}
              whileInView={{ opacity: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group perspective-1000"
            >
              <div className="card-3d bg-white p-10 rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-50 h-full transition-all duration-500 hover:shadow-2xl hover:border-blue-200">
                <div className="w-20 h-20 bg-slate-50 text-slate-800 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-blue-700 group-hover:text-white transition-all duration-500 shadow-inner group-hover:scale-110 group-hover:rotate-3">
                  {/* Fixed: Cast the icon element to React.ReactElement<any> to allow 'size' prop in cloneElement */}
                  {React.cloneElement(program.icon as React.ReactElement<any>, { size: 40 })}
                </div>
                <div className="mb-2 text-xs font-black text-blue-600 uppercase tracking-widest">{program.age}</div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{program.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed mb-8">{program.desc}</p>
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="h-full bg-blue-700"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Faculty = () => {
  const teachers = [
    { name: 'Mr. David Harrison', subject: 'Mathematics', desc: '15+ years experience in advanced calculus and competition prep.', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400' },
    { name: 'Ms. Elena Vance', subject: 'Science', desc: 'PhD in Bio-physics, passionate about hands-on laboratory learning.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400' },
    { name: 'Mrs. Sarah J. Parker', subject: 'English', desc: 'Expert in literature and creative writing with a focus on communication.', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <section className="py-32 bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20">
          <span className="text-teal-400 font-black uppercase tracking-[0.3em] text-xs mb-4 block">Mentorship</span>
          <h2 className="text-5xl font-black text-white">Our Qualified Faculty</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {teachers.map((teacher, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group"
            >
              <div className="relative mb-8 aspect-[4/5] rounded-[40px] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <div className="flex gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center text-white hover:bg-blue-600 transition-all cursor-pointer"><Mail size={20} /></div>
                    <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center text-white hover:bg-teal-500 transition-all cursor-pointer"><Phone size={20} /></div>
                  </div>
                </div>
              </div>
              <div className="inline-block px-3 py-1 bg-blue-700/20 text-blue-400 text-[10px] font-black uppercase tracking-widest rounded-full mb-3">
                {teacher.subject}
              </div>
              <h3 className="text-3xl font-black text-white mb-2">{teacher.name}</h3>
              <p className="text-slate-400 font-medium leading-relaxed">{teacher.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AdmissionForm = () => {
  return (
    <section id="admissions" className="py-32 bg-blue-700 relative overflow-hidden">
      {/* Abstract Design Elements */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-yellow-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-teal-400 rounded-full blur-3xl opacity-10"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="bg-white rounded-[50px] shadow-[0_50px_100px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-2/5 p-12 md:p-16 bg-slate-900 text-white flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 bg-blue-700 rounded-3xl flex items-center justify-center mb-10 shadow-xl shadow-blue-700/30">
                <Award size={32} />
              </div>
              <h2 className="text-4xl md:text-5xl font-black leading-tight mb-8">Apply for <br />Admission 2025</h2>
              <p className="text-slate-400 text-lg font-medium leading-relaxed mb-10">
                Join our community of lifelong learners. Our admission process is simple, transparent, and designed to find the best fit for your child's future.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-teal-400 border border-white/10">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-xs font-black text-slate-500 uppercase tracking-widest">Helpline</div>
                  <div className="text-xl font-bold">0800-OZONE (69663)</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-yellow-400 border border-white/10">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-xs font-black text-slate-500 uppercase tracking-widest">Email Support</div>
                  <div className="text-xl font-bold">admissions@ozone.edu</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-3/5 p-12 md:p-16">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Student Name</label>
                  <input type="text" placeholder="Full name of student" className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-blue-700 transition-all outline-none font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Parent/Guardian Name</label>
                  <input type="text" placeholder="Full name of parent" className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-blue-700 transition-all outline-none font-bold" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Phone Number</label>
                  <input type="tel" placeholder="+12 345 678 90" className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-blue-700 transition-all outline-none font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Applying for Class</label>
                  <select className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-blue-700 transition-all outline-none font-bold appearance-none">
                    <option>Select Class</option>
                    <option>Pre-Nursery</option>
                    <option>Grade 1 - 5</option>
                    <option>Grade 6 - 8</option>
                    <option>O-Levels</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Preferred Campus</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['Campus 1', 'Campus 2', 'Campus 3', 'Campus 4'].map((c) => (
                    <label key={c} className="cursor-pointer">
                      <input type="radio" name="campus" className="hidden peer" />
                      <div className="text-center py-3 bg-slate-50 rounded-xl font-bold text-xs border-2 border-transparent peer-checked:border-blue-700 peer-checked:bg-blue-50 transition-all">
                        {c}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Any Specific Queries?</label>
                <textarea rows={4} placeholder="Type your message here..." className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-blue-700 transition-all outline-none font-bold resize-none"></textarea>
              </div>
              <button className="w-full bg-blue-700 text-white py-6 rounded-2xl font-black text-xl hover:bg-blue-800 hover:shadow-[0_20px_50px_rgba(30,64,175,0.3)] transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
                Submit Application <ArrowRight />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const photos = [
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1544391496-1ca7c9745700?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1523050853023-8c2d27443ef8?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1524069290683-0457abfe42c3?auto=format&fit=crop&q=80&w=800',
  ];

  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-4">
          <h2 className="text-5xl font-black text-slate-900">Life at Ozone</h2>
          <div className="flex gap-4">
            <button className="text-blue-700 font-black text-sm uppercase tracking-widest hover:underline transition-all">View All Events</button>
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {photos.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative overflow-hidden rounded-[40px] shadow-2xl group cursor-zoom-in"
            >
              <img src={src} alt="School Life" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-blue-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-yellow-400 rounded-3xl flex items-center justify-center text-blue-900 mx-auto mb-4 scale-0 group-hover:scale-100 transition-transform duration-500">
                    <Star fill="currentColor" size={24} />
                  </div>
                  <h4 className="text-white font-black text-xl mb-1">Modern Facilities</h4>
                  <p className="text-blue-100 text-sm font-bold">Empowering Student Growth</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const reviews = [
    { name: 'Sarah Ahmed', role: 'Parent', text: 'Ozone School System has completely transformed my daughter\'s perspective on learning. The focus on character building is what truly sets them apart from others.' },
    { name: 'Imran Khan', role: 'Parent', text: 'The STEM facilities and robotic labs are world-class. My son is now pursuing a career in engineering, all thanks to the strong foundations built here.' },
    { name: 'Dr. Maria Joseph', role: 'Educationist', text: 'As an educator myself, I am impressed by their balanced approach to curriculum. They master the fine line between academic rigor and creative freedom.' },
  ];

  useEffect(() => {
    const timer = setInterval(() => setActive(prev => (prev + 1) % reviews.length), 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <section className="py-32 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-blue-700 font-black uppercase tracking-widest text-xs mb-4 block">Our Community</span>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight mb-8">What Parents & <br /> Experts Say</h2>
            <p className="text-xl text-slate-600 font-medium leading-relaxed mb-12">
              Don't just take our word for it. Hear from the community that grows with us every day.
            </p>
            <div className="flex gap-4">
              {reviews.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all duration-500 ${active === i ? 'w-12 bg-blue-700' : 'w-4 bg-slate-300'}`}
                />
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-yellow-400 rounded-3xl flex items-center justify-center text-blue-900 z-10 shadow-xl">
              <span className="text-7xl font-serif leading-none mt-10">“</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-white p-12 md:p-16 rounded-[50px] shadow-[0_30px_70px_rgba(0,0,0,0.08)] relative"
              >
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => <Star key={i} fill="#facc15" className="text-yellow-400" size={20} />)}
                </div>
                <p className="text-2xl md:text-3xl text-slate-700 font-bold italic leading-relaxed mb-10">
                  {reviews[active].text}
                </p>
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-700">
                    <Users size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-slate-900">{reviews[active].name}</h4>
                    <p className="text-blue-600 font-black text-xs uppercase tracking-widest">{reviews[active].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-700 font-black uppercase tracking-widest text-xs mb-4 block">Contact Details</span>
            <h2 className="text-5xl font-black text-slate-900 mb-12">Get in Touch With Us</h2>
            
            <div className="space-y-12">
              <div className="flex gap-8 group">
                <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center text-blue-700 shrink-0 group-hover:bg-blue-700 group-hover:text-white transition-all duration-300">
                  <MapPin size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-black text-slate-900 mb-2">Main Office</h4>
                  <p className="text-slate-500 text-lg font-medium leading-relaxed">Ozone Towers, Main Boulevard, <br />Global City, PC 54000</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center text-teal-500 shrink-0 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                  <Phone size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-black text-slate-900 mb-2">Admissions Office</h4>
                  <p className="text-slate-500 text-lg font-medium">0800-OZONE / +92 300 1234567</p>
                  <p className="text-slate-400 text-sm font-bold">Available Mon-Sat: 8 AM - 4 PM</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center text-yellow-500 shrink-0 group-hover:bg-yellow-500 group-hover:text-white transition-all duration-300">
                  <Mail size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-black text-slate-900 mb-2">Email Queries</h4>
                  <p className="text-slate-500 text-lg font-medium">info@ozoneschoolsystem.com</p>
                  <p className="text-slate-500 text-lg font-medium">careers@ozoneschoolsystem.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-[50px] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.1)] relative min-h-[500px]"
          >
            <div className="absolute inset-0 bg-slate-100 animate-pulse"></div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.565735623098!2d74.3414!3d31.478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI4JzQwLjgiTiA3NMKwMjAnMjkuMCJF!5e0!3m2!1sen!2s!4v1234567890" 
              className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-700 opacity-90 hover:opacity-100"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 pt-32 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-12 h-12 bg-blue-700 rounded-2xl flex items-center justify-center text-white font-black text-2xl">
                O
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Ozone<span className="text-blue-500">School</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed font-medium text-lg mb-10">
              Leading the way in educational excellence with a focus on student-centric innovation and character building.
            </p>
            <div className="flex gap-4">
              {[Globe, Music, Palette, Heart].map((Icon, i) => (
                <div key={i} className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-400 hover:bg-blue-700 hover:text-white transition-all cursor-pointer">
                  <Icon size={20} />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black text-xl mb-10">Quick Links</h4>
            <ul className="space-y-5">
              {['Home', 'About Us', 'Our Campuses', 'Admissions', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-white font-bold transition-all flex items-center gap-3 group">
                    <span className="w-2 h-2 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-all"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-xl mb-10">Academic Programs</h4>
            <ul className="space-y-5">
              {['Pre-School', 'Primary School', 'Secondary School', 'O-Levels / Matric', 'A-Levels'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-white font-bold transition-all flex items-center gap-3 group">
                    <span className="w-2 h-2 bg-teal-500 rounded-full opacity-0 group-hover:opacity-100 transition-all"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-xl mb-10">Enroll Today</h4>
            <p className="text-slate-400 mb-8 font-medium">Subscribe to our newsletter for latest updates and educational tips.</p>
            <div className="flex flex-col gap-4">
              <input type="email" placeholder="Your Email Address" className="bg-white/5 border-2 border-transparent rounded-2xl px-6 py-4 text-white outline-none focus:border-blue-700 w-full font-bold" />
              <button className="bg-blue-700 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-800 transition-all shadow-lg shadow-blue-700/20">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-500 font-bold">© 2025 Ozone School System — All Rights Reserved.</p>
          <div className="flex gap-10 text-slate-500 font-black text-xs uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-all">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-all">Terms of Service</a>
            <a href="#" className="hover:text-white transition-all">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <About />
      <Campuses />
      <AcademicPrograms />
      <Faculty />
      <AdmissionForm />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      
      {/* Global Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-yellow-400 z-[100] origin-left"
        style={{ scaleX: useScrollProgress() }}
      />
    </div>
  );
};

// Custom Hook for Scroll Progress
function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const updateProgress = () => {
      const current = window.scrollY;
      const total = document.body.scrollHeight - window.innerHeight;
      if (total === 0) return;
      setProgress(current / total);
    };
    window.addEventListener('scroll', updateProgress);
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);
  return progress;
}

export default App;