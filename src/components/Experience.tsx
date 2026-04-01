import { motion } from "motion/react";
import { EXPERIENCES, MOUNTAINS } from "../constants";
import { Mountain, MapPin, Calendar } from "lucide-react";

export default function Experience() {
  return (
    <section className="py-24 bg-stone-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-display font-bold tracking-tighter text-emerald-900 mb-6">Jejak Langkah</h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            Catatan perjalanan dan keterlibatanku dalam berbagai organisasi serta dunia pecinta alam.
          </p>
        </div>

        {/* Mountains Grid */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-3 bg-emerald-800 text-white rounded-2xl shadow-lg">
              <Mountain size={24} />
            </div>
            <h3 className="text-2xl font-display font-bold text-emerald-900 uppercase tracking-widest">Daftar Puncak & Bukit</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {MOUNTAINS.map((mtn, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group bg-white p-6 rounded-3xl border border-stone-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all text-center relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-emerald-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-emerald-600 mb-2">{mtn.type}</span>
                <h4 className="text-lg font-display font-bold text-emerald-900 mb-2">{mtn.name}</h4>
                <div className="flex items-center justify-center gap-1 text-[10px] text-stone-500 font-medium">
                  <MapPin size={10} className="text-emerald-500" />
                  {mtn.location}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-3 bg-emerald-800 text-white rounded-2xl shadow-lg">
              <Calendar size={24} />
            </div>
            <h3 className="text-2xl font-display font-bold text-emerald-900 uppercase tracking-widest">Pengalaman Organisasi</h3>
          </div>
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-[40px] border border-stone-200 shadow-sm hover:shadow-2xl transition-all flex flex-col md:flex-row md:items-center justify-between gap-8 relative group"
            >
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <h3 className="text-2xl font-display font-bold text-emerald-900">{exp.role}</h3>
                  <span className="px-4 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold uppercase rounded-full tracking-widest">
                    {exp.period}
                  </span>
                </div>
                <p className="text-emerald-600 font-bold text-lg mb-6 flex items-center gap-2">
                  <span className="w-8 h-0.5 bg-emerald-600 rounded-full"></span>
                  {exp.company}
                </p>
                <p className="text-stone-600 leading-relaxed text-lg max-w-4xl">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
