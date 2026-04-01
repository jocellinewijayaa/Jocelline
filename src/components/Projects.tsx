import { motion } from "motion/react";
import { PROJECTS, PLANNED_PROJECTS } from "../constants";
import { ExternalLink, Calendar, MapPin, Flag } from "lucide-react";

export default function Projects() {
  return (
    <section className="py-24 bg-stone-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-display font-bold tracking-tighter text-emerald-900 mb-6">Puncak Bermakna</h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            Beberapa puncak gunung yang telah aku capai dan dokumentasi perjalanannya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-[40px] overflow-hidden border border-stone-200 shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-emerald-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="p-4 bg-white/90 backdrop-blur-sm rounded-full text-emerald-900 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <ExternalLink size={24} />
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-display font-bold text-emerald-900 mb-4 group-hover:text-emerald-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-stone-600 leading-relaxed text-sm">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Planned Projects Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold tracking-widest uppercase mb-6">
            <Flag size={14} />
            <span>Ekspedisi Mendatang</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-bold tracking-tighter text-emerald-900 mb-6">Rencana Ekspedisi</h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            Rencana kegiatan outdoor dan ekspedisi mendatang yang sedang dalam tahap persiapan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {PLANNED_PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[40px] border border-emerald-100 shadow-sm relative overflow-hidden group hover:shadow-2xl transition-all duration-500"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-[80px] -mr-8 -mt-8 group-hover:bg-emerald-100 transition-colors duration-500"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-display font-bold text-emerald-900 mb-6">{project.title}</h3>
                <div className="flex flex-col gap-4 mb-8">
                  <div className="flex items-center gap-3 text-emerald-700 font-bold text-sm uppercase tracking-widest">
                    <Calendar size={18} className="text-emerald-500" />
                    <span>{project.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-stone-500 font-medium text-sm">
                    <MapPin size={18} className="text-emerald-500" />
                    <span>{project.location}</span>
                  </div>
                </div>
                <p className="text-stone-600 leading-relaxed text-lg">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
