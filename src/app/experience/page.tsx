import { ParallaxSection } from "@/components/ui/FeatureCard";
import { Compass, Moon, Sun, Trees, Utensils } from "lucide-react";
import Image from "next/image";

export default function Experience() {
  const experiences = [
    {
      title: "Morning Awakening",
      time: "07:00 AM",
      desc: "Wake up to mist rising through the ancient canopy. Enjoy locally roasted artisan coffee on your heated private deck while the forest slowly comes to life.",
      icon: <Sun className="w-8 h-8 text-gold-400" />,
      align: "left",
      image: "https://images.unsplash.com/photo-1723076933237-dadde0a09c60?q=80&w=2000&auto=format"
    },
    {
      title: "Guided Foraging",
      time: "10:30 AM",
      desc: "Join our expert mycologist and botanist for a private walk through our 200-acre estate. Discover edible treasures that our chef will incorporate into your evening meal.",
      icon: <Trees className="w-8 h-8 text-gold-400" />,
      align: "right",
      image: "https://images.unsplash.com/photo-1767948156211-6ca3bbe4c115?q=80&w=2000&auto=format"
    },
    {
      title: "Wilderness Spa",
      time: "03:00 PM",
      desc: "Unwind in our glass-walled cedar sauna suspended over the ravine. Follow with a cold plunge in the private, crystal-clear river pool just steps from your cabin.",
      icon: <Compass className="w-8 h-8 text-gold-400" />,
      align: "left",
      image: "https://images.unsplash.com/photo-1703782997446-fba282cbfce6?q=80&w=2000&auto=format"
    },
    {
      title: "Culinary Journey",
      time: "07:30 PM",
      desc: "A bespoke seven-course tasting menu prepared by your private chef, featuring ingredients foraged that morning, paired with exceptional wines from our cellar.",
      icon: <Utensils className="w-8 h-8 text-gold-400" />,
      align: "right",
      image: "https://images.unsplash.com/photo-1689729803819-6e0f12f973bc?q=80&w=2000&auto=format"
    },
    {
      title: "Starlight Retreat",
      time: "10:00 PM",
      desc: "Retire to your suite where the glass ceiling offers an unobstructed view of the Milky Way, completely free from light pollution. Fall asleep to the gentle rush of the river.",
      icon: <Moon className="w-8 h-8 text-gold-400" />,
      align: "left",
      image: "https://images.unsplash.com/photo-1689729738817-fb1f4256769d?q=80&w=2000&auto=format"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-24">
      {/* Header */}
      <section className="py-20 px-6 text-center max-w-4xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">The Experience</h1>
        <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed">
          More than just a stay. We curate moments of profound connection with nature, wrapped in uncompromising luxury and dedicated service.
        </p>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto relative w-full">
        {/* Center Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold-500/30 to-transparent hidden md:block"></div>

        <div className="space-y-32">
          {experiences.map((exp, index) => (
            <ParallaxSection key={index}>
              <div className={`flex flex-col md:flex-row items-center justify-between gap-16 md:gap-0 relative ${
                exp.align === 'right' ? 'md:flex-row-reverse' : ''
              }`}>
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-forest-950 border border-gold-500/50 items-center justify-center z-20 shadow-[0_0_15px_rgba(225,169,18,0.2)]">
                  <div className="w-2 h-2 rounded-full bg-gold-400"></div>
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 flex flex-col justify-center px-4 md:px-0 ${
                  exp.align === 'right' ? 'md:items-start md:pl-12 lg:pl-24' : 'md:items-end md:pr-12 lg:pr-24'
                }`}>
                  <div className="w-full max-w-[320px] lg:max-w-[400px] flex flex-col items-center md:items-start text-center md:text-left">
                    <div className="mb-4 inline-block p-4 rounded-full bg-white/5 border border-white/10 self-center md:self-start">
                      {exp.icon}
                    </div>
                    <span className="text-gold-400 font-mono tracking-widest text-sm mb-2 uppercase">{exp.time}</span>
                    <h3 className="font-serif text-3xl text-white mb-4">{exp.title}</h3>
                    <p className="text-white/60 font-light leading-relaxed">
                      {exp.desc}
                    </p>
                  </div>
                </div>

                {/* Real Image representation */}
                <div className={`w-full md:w-1/2 flex pt-8 md:pt-0 ${
                  exp.align === 'right' ? 'md:justify-end md:pr-12 lg:pr-24' : 'md:justify-start md:pl-12 lg:pl-24'
                }`}>
                  <div className="w-full max-w-[500px] h-[450px] rounded-sm glass-card relative overflow-hidden group">
                    <Image 
                      src={exp.image}
                      alt={exp.title}
                      fill
                      className="object-cover transform group-hover:scale-110 transition-transform duration-1000"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-forest-950/20 group-hover:bg-transparent transition-colors duration-700"></div>
                  </div>
                </div>
              </div>
            </ParallaxSection>
          ))}
        </div>
      </section>
    </div>
  );
}
