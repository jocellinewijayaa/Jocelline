import { motion } from "motion/react";
import { SKILLS } from "../constants";
import { ShieldCheck } from "lucide-react";

export default function Skills() {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <section className="py-24 bg-white relative overflow-hidden topo-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-display font-bold tracking-tighter text-emerald-900 mb-6">Keahlian & Perlengkapan</h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            Keterampilan teknis dan pengetahuan lapangan yang aku miliki dalam pendakian.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className="p-8 rounded-[40px] bg-stone-50 border border-stone-200 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="flex items-center gap-2 mb-8">
                <ShieldCheck size={18} className="text-emerald-600" />
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">{category}</h3>
              </div>
              <div className="space-y-8">
                {SKILLS.filter(s => s.category === category).map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-sm font-bold text-emerald-950 uppercase tracking-wider">{skill.name}</span>
                      <span className="text-[10px] font-mono text-emerald-500 font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-emerald-100 rounded-full overflow-hidden mb-3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-emerald-600 rounded-full"
                      ></motion.div>
                    </div>
                    {skill.description && (
                      <p className="text-[11px] text-stone-500 leading-relaxed italic font-medium">
                        {skill.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
