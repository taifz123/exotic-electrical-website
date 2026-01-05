import { Button } from "@/components/ui/button";
import PulsarGridBackground from "@/components/ui/pulsar-grid-background";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Zap, Activity, Home, Building, Factory, Phone, Mail, MapPin, CheckCircle } from "lucide-react";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 1,
    },
  }),
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PulsarGridBackground>
        <div className="container mx-auto px-4 py-12 relative z-10">
          
          {/* Hero Section */}
          <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0}
              className="mb-8"
            >
              {/* Logo Placeholder - User will upload logo(1).png */}
              <div className="w-48 h-48 mx-auto mb-6 relative flex items-center justify-center">
                <img 
                  src="/images/logo(1).png" 
                  alt="Exotic Electrical Logo" 
                  className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = '<div class="text-6xl text-primary font-bold border-4 border-primary rounded-full w-48 h-48 flex items-center justify-center bg-background/50 backdrop-blur-sm">EE</div>';
                  }}
                />
              </div>
            </motion.div>

            <motion.h1
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={1}
              className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4 drop-shadow-[0_0_10px_rgba(0,255,255,0.3)]"
            >
              EXOTIC ELECTRICAL <span className="text-primary">PTY LTD</span>
            </motion.h1>

            <motion.p
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={2}
              className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-8"
            >
              Powering Sydney for over 8 years with industrial, commercial, and domestic excellence.
            </motion.p>

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={3}
              className="flex flex-wrap gap-4 justify-center"
            >
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all hover:scale-105">
                <Phone className="mr-2 h-5 w-5" /> Call 0415 054 695
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 text-lg px-8 py-6 rounded-full backdrop-blur-sm transition-all hover:scale-105">
                <Mail className="mr-2 h-5 w-5" /> Email Us
              </Button>
            </motion.div>
          </div>

        </div>
      </PulsarGridBackground>

      {/* Services Section */}
      <section className="py-20 bg-background/95 relative border-t border-primary/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Our <span className="text-primary">Services</span></h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive electrical solutions tailored to your specific needs across all sectors.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<Factory className="h-12 w-12 text-primary" />}
              title="Industrial"
              description="Heavy-duty electrical installations, maintenance, and repairs for factories and warehouses. Specialized in 3-phase power and automation."
              image="/images/image1.png"
            />
            <ServiceCard 
              icon={<Building className="h-12 w-12 text-primary" />}
              title="Commercial"
              description="Reliable power solutions for offices, retail spaces, and commercial buildings. Lighting design, data cabling, and safety compliance."
              image="/images/image2.png"
            />
            <ServiceCard 
              icon={<Home className="h-12 w-12 text-primary" />}
              title="Domestic"
              description="Complete home electrical services including renovations, switchboard upgrades, LED lighting, and emergency repairs."
              image="/images/image3.png"
            />
          </div>
        </div>
      </section>

      {/* About & Stats Section */}
      <section className="py-20 bg-secondary/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/image4.png')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-6 text-white">Why Choose <span className="text-primary">Exotic Electrical?</span></h2>
              <div className="space-y-4">
                <FeatureItem text="8 Years in Business" />
                <FeatureItem text="Fully Licensed (No. 452424c)" />
                <FeatureItem text="ABN: 24 680 056 455" />
                <FeatureItem text="Sydney Wide Service" />
                <FeatureItem text="Professional & Reliable" />
              </div>
              
              <div className="mt-8 p-6 bg-card/50 backdrop-blur-md border border-primary/20 rounded-xl">
                <div className="flex items-center gap-4">
                  <Activity className="h-10 w-10 text-primary animate-pulse" />
                  <div>
                    <p className="text-sm text-muted-foreground">Emergency Contact</p>
                    <p className="text-2xl font-bold text-white">0415 054 695</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[400px] rounded-2xl overflow-hidden border border-primary/30 shadow-[0_0_30px_rgba(0,255,255,0.15)]"
            >
              {/* Video Placeholder - User will upload video.mp4 */}
              <video 
                className="w-full h-full object-cover"
                autoPlay 
                muted 
                loop 
                playsInline
                poster="/images/image5.png"
              >
                <source src="/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent pointer-events-none"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto bg-card border border-primary/20 rounded-2xl p-8 md:p-12 shadow-[0_0_50px_rgba(0,255,255,0.1)]"
          >
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Get In Touch</h2>
              <p className="text-muted-foreground">Ready to start your project? Contact us today for a quote.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <ContactItem 
                icon={<Phone className="h-8 w-8 text-primary" />}
                title="Phone"
                value="0415 054 695"
                href="tel:0415054695"
              />
              <ContactItem 
                icon={<Mail className="h-8 w-8 text-primary" />}
                title="Email"
                value="info@exoticelectrical.com"
                href="mailto:info@exoticelectrical.com"
              />
              <ContactItem 
                icon={<MapPin className="h-8 w-8 text-primary" />}
                title="Service Area"
                value="Sydney Wide"
                href="#"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-black border-t border-primary/10 text-center text-muted-foreground text-sm">
        <div className="container mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} Exotic Electrical PTY Ltd. All rights reserved.</p>
          <p className="mt-2">ABN 24 680 056 455 | Lic No. 452424c</p>
        </div>
      </footer>
    </div>
  );
}

function ServiceCard({ icon, title, description, image }: { icon: React.ReactNode, title: string, description: string, image: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden rounded-xl bg-card border border-primary/10 hover:border-primary/50 transition-all duration-300"
    >
      <div className="h-48 overflow-hidden relative">
        <div className="absolute inset-0 bg-primary/20 z-10 group-hover:bg-primary/10 transition-colors"></div>
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.parentElement!.classList.add('bg-secondary');
          }}
        />
      </div>
      <div className="p-6 relative z-20 bg-card">
        <div className="mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
          {icon}
        </div>
        <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
      <span className="text-lg text-foreground/90">{text}</span>
    </div>
  );
}

function ContactItem({ icon, title, value, href }: { icon: React.ReactNode, title: string, value: string, href: string }) {
  return (
    <a href={href} className="flex flex-col items-center p-6 rounded-xl hover:bg-primary/5 transition-colors group">
      <div className="mb-4 p-4 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors shadow-[0_0_15px_rgba(0,255,255,0.2)]">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2 text-white">{title}</h3>
      <p className="text-primary font-medium">{value}</p>
    </a>
  );
}
