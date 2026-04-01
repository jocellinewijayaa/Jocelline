import { motion } from "motion/react";

export default function About() {
  return (
    <section className="py-24 bg-white relative overflow-hidden topo-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter text-emerald-900">Tentang Petualanganku</h2>
            <div className="w-24 h-1.5 bg-emerald-600 rounded-full"></div>
            <p className="text-zinc-700 leading-relaxed text-lg">
              Namaku Jocelline Aurora Wijaya. Aku adalah siswi berusia 17 tahun di SMA Katolik Frateran Surabaya yang menemukan ketertarikan pada dunia pendakian sejak kelas 11, saat bergabung dengan ekstrakurikuler Pecinta Alam dari sekolah.
            </p>
            <p className="text-zinc-700 leading-relaxed">
              Awalnya sederhana—aku tumbuh di kota yang tidak memiliki gunung. Saat pindah ke Surabaya, rasa penasaran itu akhirnya terjawab: aku ingin mencoba sesuatu yang sebelumnya tidak pernah bisa aku lakukan. Pendakian pertamaku dimulai dari sebuah bukit di Mojokerto, Phutuk Siwur. Rasanya tidak mudah, tapi juga tidak terlalu berat—cukup untuk membuatku ingin kembali lagi. Sejak saat itu, perjalanan terus berlanjut.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                <h4 className="text-4xl font-display font-bold text-emerald-900">2+</h4>
                <p className="text-sm text-emerald-600 font-bold uppercase tracking-widest">Tahun Mendaki</p>
              </div>
              <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                <h4 className="text-4xl font-display font-bold text-emerald-900">10+</h4>
                <p className="text-sm text-emerald-600 font-bold uppercase tracking-widest">Puncak Takluk</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-emerald-900 p-12 rounded-[40px] shadow-2xl relative"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <svg width="100" height="100" viewBox="0 0 24 24" fill="white"><path d="M14 6l-3.75 5 2.85 3.8-1.6 1.2C9.81 13.75 7 10 7 10l-6 8h22L14 6z"/></svg>
            </div>
            <h3 className="text-2xl font-display font-bold mb-8 text-emerald-100 uppercase tracking-widest">Filosofi Hidupku</h3>
            <p className="text-emerald-50 italic leading-relaxed text-2xl font-light text-center py-4">
              "Jangan ambil apapun kecuali foto, jangan bunuh apapun kecuali waktu, dan jangan tinggalkan apapun kecuali jejak."
            </p>
            <div className="mt-8 flex justify-center">
              <div className="w-12 h-1 bg-emerald-500/30 rounded-full"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
