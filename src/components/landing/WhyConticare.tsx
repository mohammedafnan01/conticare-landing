import { motion } from "framer-motion";
import WordReveal from "@/components/ui/WordReveal";

const WhyConticare = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="text-primary font-semibold text-xs uppercase tracking-[0.25em] mb-4 block">
              About Conticare
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-5 leading-tight">
              <WordReveal text="Why Conticare?" />
            </h2>
            <p className="text-muted-foreground text-base max-w-2xl mx-auto leading-relaxed">
              40 Years of Security, Sealed with Trust
            </p>
          </motion.div>

          {/* Two Column Layout */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="grid lg:grid-cols-2 gap-8 sm:gap-10 items-center"
          >
            {/* Left: Video */}
            <div className="relative group">
              {/* Gradient Glow Background */}
              <motion.div
                className="absolute -inset-6 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                aria-hidden="true"
              />
              
              {/* Video Container */}
              <div className="relative rounded-[20px] overflow-hidden shadow-[0_30px_80px_-20px_hsl(var(--foreground)/0.15)] border border-primary/10">
                <div className="aspect-video bg-black relative">
                  <iframe
                    src="https://www.youtube.com/embed/dSt9CDJvaJo?autoplay=0&controls=1&modestbranding=1&rel=0&fs=1"
                    title="Conticare - Security Seals"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="space-y-6 lg:pl-4">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-4"
              >
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
                  Global Reliability. Security Excellence.
                </h3>
                <p className="text-muted-foreground leading-relaxed text-base">
                  With 40 years of expertise in container security, Conticare has become the trusted choice for logistics companies across 30+ countries. Our high-security seals protect millions of shipments annually, ensuring cargo integrity and compliance with international standards.
                </p>
              </motion.div>

              {/* Trust Points */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="space-y-3 pt-4"
              >
                {[
                  { title: "Global Supply Chain", desc: "Serving logistics leaders worldwide with ISO 17712 certified products" },
                  { title: "Tamper Evidence", desc: "Advanced seal designs provide definitive proof of unauthorized access" },
                  { title: "Custom Solutions", desc: "Tailored seal configurations to match your specific security requirements" },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start group/item">
                    <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2 group-hover/item:bg-primary/80 transition-colors" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground text-sm mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="pt-4"
              >
                <a
                  href="#products"
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-primary text-primary-foreground font-semibold text-sm rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_12px_24px_-8px_hsl(195,80%,18%,0.35)]"
                >
                  Explore Products
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default WhyConticare;
