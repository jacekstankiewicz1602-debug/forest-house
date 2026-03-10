import { HeroSection } from "@/components/layout/HeroSection";
import { ParallaxSection, FeatureCard } from "@/components/ui/FeatureCard";
import { Leaf, Wind, Droplets, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />

      {/* Intro Section */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight">
              Where Luxury <br />
              <span className="text-gold-gradient">Meets The Wild</span>
            </h2>
            <div className="space-y-6 text-white/70 font-light text-lg leading-relaxed">
              <p>
                Forest Haven is an architectural masterpiece hidden within 200 acres of pristine, private forest. Designed to blend seamlessly with its ancient surroundings, the estate offers an unparalleled retreat for those seeking absolute privacy and uncompromising luxury.
              </p>
              <p>
                Wake up to the sound of whispering pines, bathe in light filtered through century-old canopies, and experience nature without sacrificing the comforts of world-class design.
              </p>
            </div>
            <Link 
              href="/experience" 
              className="inline-flex items-center gap-3 mt-10 text-gold-400 hover:text-gold-300 transition-colors group uppercase tracking-widest text-sm font-medium"
            >
              The Full Experience
              <ArrowRight size={18} className="transform group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
          
          {/* Real image instead of abstract svg */}
          <div className="relative h-[600px] w-full rounded-sm overflow-hidden glass-card flex items-center justify-center group">
            <div className="absolute inset-0 z-0">
              <Image 
                src="https://images.unsplash.com/photo-1703782997454-8eb0d4d94e9c?q=80&w=2000&auto=format"
                alt="Modern Forest House"
                fill
                className="object-cover transform group-hover:scale-105 transition-transform duration-1000"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 to-transparent z-10" />
            </div>
            
            <div className="absolute bottom-8 left-8 right-8 z-30">
              <p className="font-serif text-2xl text-white mb-2">Architectural Harmony</p>
              <p className="text-gold-400/80 text-sm tracking-wider uppercase">Award-winning Design</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Parallax */}
      <ParallaxSection>
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10 w-full">
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Curated Amenities</h2>
            <p className="text-white/60 uppercase tracking-[0.2em] text-sm">Every detail considered</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              title="Private Spa"
              description="A glass-walled sauna and cedar hot tub overlooking the ravine."
              icon={<Droplets size={32} />}
              delay={0}
            />
            <FeatureCard 
              title="Chef's Kitchen"
              description="Professional-grade appliances stocked with local organic provisions."
              icon={<Wind size={32} />}
              delay={0.1}
            />
            <FeatureCard 
              title="Forest Trails"
              description="10 miles of private trails starting right from your deck."
              icon={<Leaf size={32} />}
              delay={0.2}
            />
            <FeatureCard 
              title="Secluded Location"
              description="Accessible only by private road, ensuring absolute privacy."
              icon={<MapPin size={32} />}
              delay={0.3}
            />
          </div>
        </section>
      </ParallaxSection>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden flex items-center justify-center flex-col text-center px-6">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://plus.unsplash.com/premium_photo-1710248800816-1d8054503e40?q=80&w=2000&auto=format"
            alt="Luxury Cabin in Deep Forest"
            fill
            className="object-cover"
            unoptimized
          />
          <div className="absolute inset-0 bg-forest-950/80 z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-gold-500/10 rounded-full blur-[120px] pointer-events-none z-20" />
        </div>
        
        <div className="relative z-30 max-w-3xl mx-auto space-y-10">
          <Leaf className="text-gold-400 mx-auto" size={48} strokeWidth={1} />
          <h2 className="font-serif text-5xl md:text-6xl text-white">Your Sanctuary Awaits</h2>
          <p className="text-white/80 font-light text-xl">
            Escape the ordinary. Immerse yourself in the extraordinary.
          </p>
          <div className="pt-8">
            <Link 
              href="/booking"
              className="inline-flex items-center justify-center px-12 py-5 bg-gold-400 text-forest-950 font-medium tracking-widest uppercase hover:bg-gold-300 transition-colors w-full sm:w-auto min-w-[250px] rounded-sm"
            >
              Reserve Dates
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
