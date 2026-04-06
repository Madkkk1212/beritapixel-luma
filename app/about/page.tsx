import { PixelTag } from "@/components/ui/PixelTag";

const TECH_STACK = [
  "TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion",
  "Node.js", "PostgreSQL", "Prisma", "Docker", "AWS",
];

const EXPERIENCE = [
  {
    year: "2024",
    title: "Senior Software Engineer",
    company: "Nexus Cybernetics",
    desc: "Memimpin arsitektur frontend dan membangun aplikasi edge yang skalabel untuk klien enterprise.",
  },
  {
    year: "2021",
    title: "Fullstack Developer",
    company: "Neon Systems",
    desc: "Mengembangkan microservices dan antarmuka React yang tangguh untuk klien perusahaan besar.",
  },
  {
    year: "2018",
    title: "UI/UX Designer",
    company: "Pixel Forge",
    desc: "Merancang pengalaman web bernuansa retro dan sistem desain yang inovatif.",
  },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20 z-10 relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Left Column: Intro & Tech */}
        <div className="lg:col-span-7 space-y-12">
          <section className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold font-sans">
              INIT_PROFIL<span className="animate-pulse">_</span>
            </h1>
            <div className="prose prose-invert prose-lg max-w-none text-primary-fg/80 font-sans">
              <p>
                Halo. Saya adalah seorang software engineer dan pengrajin digital yang berspesialisasi dalam menjembatani celah antara sistem berkinerja tinggi dan pengalaman pengguna yang tak terlupakan.
              </p>
              <p>
                Pendekatan saya memadukan paradigma UI modern berbasis grid dengan seni pixel nostalgia, menghasilkan lingkungan digital yang terasa ekspansif sekaligus intim. Saya membangun untuk edge, mengoptimalkan hingga milidetik, dan merancang untuk manusia.
              </p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="font-pixel text-xl text-neon-cyan">MODUL_SISTEM()</h2>
            <div className="flex flex-wrap gap-3">
              {TECH_STACK.map((tech) => (
                <PixelTag
                  key={tech}
                  variant="default"
                  className="text-sm px-3 py-1.5 hover:border-neon-cyan hover:text-neon-cyan transition-colors"
                >
                  {tech}
                </PixelTag>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Timeline */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-primary-bg border-[3px] border-primary-fg/20 pixel-corners p-6 md:p-8 relative">
            <h2 className="font-pixel text-xl text-neon-green mb-8">LOG_PERJALANAN</h2>

            <div className="space-y-8 border-l-2 border-primary-fg/20 ml-2 pl-6 relative">
              {EXPERIENCE.map((exp, i) => (
                <div key={i} className="relative group">
                  {/* Timeline Node */}
                  <span className="absolute -left-[31px] top-1 w-4 h-4 bg-primary-bg border-2 border-primary-fg/50 pixel-corners group-hover:border-neon-green group-hover:bg-neon-green/20 transition-colors" />

                  <div className="space-y-1">
                    <span className="font-pixel text-[10px] text-neon-purple">{exp.year}</span>
                    <h3 className="text-lg font-bold font-sans group-hover:text-neon-green transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-sm text-primary-fg/60 font-sans">{exp.company}</p>
                    <p className="text-primary-fg/80 text-sm mt-2">{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
