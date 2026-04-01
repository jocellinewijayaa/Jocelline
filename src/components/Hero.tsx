import { motion } from "motion/react";
import { ArrowRight, Mountain, Compass, Map } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden mountain-bg mountain-gradient">
      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 left-[10%] text-emerald-200/40 hidden lg:block"
      >
        <Mountain size={48} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-40 right-[15%] text-emerald-200/40 hidden lg:block"
      >
        <Compass size={40} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold tracking-wider uppercase mb-6">
              <Map size={14} />
              <span>Siap mendaki gunung-gunung Indonesia!</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-emerald-950 mb-6 leading-[0.9]">
              PUNCAK <br />
              <span className="text-emerald-600 italic">MENANTI.</span>
            </h1>
            <p className="text-lg text-stone-600 mb-8 max-w-xl mx-auto lg:mx-0 font-medium">
              Halo, Aku Jocelline. Siswi SMA Frateran yang hobinya menaklukkan ketinggian. Mari menjelajah bersama!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="px-8 py-4 bg-emerald-800 text-white rounded-full font-bold hover:bg-emerald-900 transition-all flex items-center gap-2 group shadow-lg shadow-emerald-900/20">
                LIHAT PERJALANANKU
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative w-80 h-80 md:w-[450px] md:h-[450px] mx-auto">
              <div className="absolute inset-0 bg-emerald-800 rounded-[40px] rotate-3 -z-10 opacity-10"></div>
              <div className="absolute inset-0 border-2 border-emerald-800/20 rounded-[40px] -rotate-3 -z-10"></div>
              <img 
                src="https://picsum.photos/seed/mountain-summit/1000/1000" 
                alt="Mountain Summit" 
                className="w-full h-full object-cover rounded-[40px] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl hidden md:block">
                <p className="text-xs font-bold text-emerald-900 uppercase tracking-widest">Elevasi Tertinggi</p>
                <p className="text-2xl font-display font-bold text-emerald-600">3,726m</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
