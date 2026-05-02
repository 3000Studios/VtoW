import { Link } from "react-router-dom";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mic, Send, Loader2, Wand2, ArrowLeft, ArrowRight, Eye, Download, Lock } from "lucide-react";
import { cn } from "../../lib/utils";
import { generateWebsiteVariations, WebsiteConfig } from "../../services/aiService";

export const GeneratorSection = () => {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [variations, setVariations] = useState<WebsiteConfig[]>([]);
  const [activeVariation, setActiveVariation] = useState<number | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    try {
      const results = await generateWebsiteVariations(prompt);
      setVariations(results);
      setActiveVariation(0);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // In a real app, integrate Web Speech API here
    if (!isRecording) {
      // Mock start recording
      console.log("Recording started...");
    } else {
      // Mock stop recording
      console.log("Recording stopped.");
      setPrompt("Build a luxurious modern Italian restaurant website with a dark theme and elegant typography.");
    }
  };

  return (
    <section className="py-24 px-6 lg:px-12 relative overflow-hidden" id="generator">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-4xl lg:text-6xl font-black mb-6 italic tracking-tight">Try the Live Generator</h2>
          <p className="text-white/40 max-w-2xl">
            Experience the precision of AI web architecture. No templates. No drag-and-drop. Just your voice.
          </p>
        </div>

        {/* Input Bar */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="relative group">
             <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-cyan to-brand-purple rounded-3xl blur opacity-20 group-focus-within:opacity-50 transition duration-500"></div>
             <div className="relative glass p-2 rounded-3xl flex items-center gap-2">
              <button 
                onClick={toggleRecording}
                className={cn(
                  "p-4 rounded-2xl transition-all",
                  isRecording ? "bg-red-500 text-white animate-pulse" : "bg-white/5 text-brand-cyan hover:bg-white/10"
                )}
              >
                <Mic className="w-6 h-6" />
              </button>
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your website idea (e.g. 'Luxury spa in Bali')..."
                className="flex-grow bg-transparent border-none focus:ring-0 text-lg px-4"
                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              />
              <button 
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="p-4 bg-brand-cyan text-black rounded-2xl font-black disabled:opacity-50 hover:scale-105 transition-transform"
              >
                {isGenerating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Wand2 className="w-6 h-6" />}
              </button>
            </div>
          </div>
          <div className="mt-4 flex gap-3 flex-wrap justify-center">
            {["Startup Landing", "Fitness Coach", "Creative Portfolio", "Bistro"].map((tag) => (
              <button 
                key={tag} 
                onClick={() => setPrompt(`Build a website for a ${tag}`)}
                className="text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-full border border-white/10 hover:border-brand-cyan/50 hover:bg-brand-cyan/10 transition-all text-white/40 hover:text-brand-cyan"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Output Area */}
        <AnimatePresence mode="wait">
          {variations.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              className="grid grid-cols-1 lg:grid-cols-4 gap-8"
            >
              {/* Variation Selector */}
              <div className="lg:col-span-1 flex flex-col gap-4">
                <h3 className="text-xl font-bold mb-4">Variations</h3>
                {variations.map((v, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveVariation(i)}
                    className={cn(
                      "flex items-center justify-between p-4 rounded-2xl text-left glass transition-all",
                      activeVariation === i ? "border-brand-cyan bg-white/10" : "hover:bg-white/5 opacity-60"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-cyan/20 flex items-center justify-center text-brand-cyan font-bold italic">
                        {i + 1}
                      </div>
                      <div>
                        <p className="font-bold text-sm">{v.name}</p>
                        <p className="text-[10px] uppercase tracking-widest text-white/40">{v.industry}</p>
                      </div>
                    </div>
                  </button>
                ))}
                
                <div className="mt-8 p-6 glass rounded-3xl">
                   <div className="flex items-center gap-2 text-brand-purple mb-4">
                      <Lock className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-widest">Premium Features</span>
                   </div>
                   <p className="text-xs text-white/40 mb-4 italic">Code export and full resolution hosting available in Pro plans.</p>
                   <button className="w-full py-3 bg-brand-purple text-white rounded-xl text-xs font-bold hover:scale-105 transition-transform">Upgrade Now</button>
                </div>
              </div>

              {/* Preview Window */}
              <div className="lg:col-span-3 flex flex-col gap-4">
                 <div className="flex items-center justify-between px-4">
                    <div className="flex gap-2">
                       <div className="w-3 h-3 rounded-full bg-red-500/50" />
                       <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                       <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                    <div className="flex gap-4">
                       <Link 
                         to="/preview" 
                         state={{ config: variations[activeVariation] }}
                         className="flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors"
                       >
                         <Eye className="w-4 h-4" /> Full Preview
                       </Link>
                       <button className="flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors"><Download className="w-4 h-4" /> Export</button>
                    </div>
                 </div>

                 {/* The Actual Generated Site Preview */}
                 <div className="relative glass h-[600px] rounded-[2rem] overflow-hidden group">
                    <div className="absolute inset-0 z-10 pointer-events-none border-[12px] border-[#0a0a0a]" />
                    <div className="h-full overflow-y-auto custom-scrollbar bg-black p-4 relative">
                       {activeVariation !== null && (
                         <div className="watermark absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 z-20">
                            <span className="text-6xl font-black -rotate-45 uppercase">VoiceToWebsite.com Preview</span>
                         </div>
                       )}
                       
                       <AnimatePresence mode="wait">
                          {activeVariation !== null && (
                            <motion.div
                              key={activeVariation}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="w-full"
                            >
                               <GeneratedSitePreview config={variations[activeVariation]} />
                            </motion.div>
                          )}
                       </AnimatePresence>
                    </div>
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

// --- This helper component renders the mock "Generated Site" ---
export const GeneratedSitePreview = ({ config }: { config: WebsiteConfig }) => {
  const getIndustryImage = (industry: string) => {
    const urls: Record<string, string> = {
      beauty: "https://images.unsplash.com/photo-1560066984-138dadb4c035",
      fitness: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
      restaurant: "https://images.unsplash.com/photo-1517248135467-4c7ed9d42339",
      realestate: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
      music: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
      tech: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e",
      startup: "https://images.unsplash.com/photo-1559136555-9303baea8ebd",
      consulting: "https://images.unsplash.com/photo-1454165833767-027ff0d58883",
      automotive: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7",
    };
    return (urls[config.industry.toLowerCase()] || urls.tech) + "?auto=format&fit=crop&q=80&w=1200";
  };

  return (
    <div className="min-h-screen text-white rounded-xl overflow-hidden" style={{ fontFamily: config.style.fontFamily }}>
      {/* Header */}
      <nav className="p-6 flex justify-between items-center bg-black/40 backdrop-blur-md sticky top-0 z-10 border-b border-white/5">
        <span className="font-black italic text-lg" style={{ color: config.style.primaryColor }}>{config.name}</span>
        <div className="flex gap-6 text-[10px] uppercase tracking-widest font-bold opacity-60">
          <span>Home</span>
          <span>Services</span>
          <span>Pricing</span>
          <span>Contact</span>
        </div>
      </nav>

      {/* Hero */}
      <header className="py-20 px-8 text-center relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${config.style.primaryColor}20, ${config.style.secondaryColor}20)` }}>
        <div className="absolute inset-0 -z-10">
           <img src={getIndustryImage(config.industry)} alt="Industry" className="w-full h-full object-cover opacity-20 blur-sm" />
        </div>
        <h1 className="text-4xl font-black mb-4 leading-tight">{config.hero.title}</h1>
        <p className="text-sm opacity-60 max-w-sm mx-auto mb-8 font-medium">{config.hero.subtitle}</p>
        <button className="px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest text-black" style={{ backgroundColor: config.style.primaryColor }}>
          {config.hero.cta}
        </button>
        
        {/* Hero Product Shot */}
        <div className="mt-12 w-full aspect-video rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden shadow-2xl">
             <img src={getIndustryImage(config.industry)} alt="Featured" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      </header>


      {/* Dynamic Sections */}
      {config.sections.map((section, idx) => (
        <section key={idx} className="py-20 px-8 border-b border-white/5">
           <h2 className="text-2xl font-black mb-12 italic uppercase tracking-tighter" style={{ color: config.style.primaryColor }}>{section.title}</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {section.items.map((item, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center mb-4 italic font-black" style={{ color: config.style.primaryColor }}>{i+1}</div>
                  <h4 className="font-bold mb-2">{typeof item === "string" ? item : item.name}</h4>
                  <p className="text-[10px] opacity-40 leading-relaxed">Intelligence meets high-end design. Generated specifically for your industry benchmarks.</p>
                </div>
              ))}
           </div>
        </section>
      ))}

      {/* Pricing */}
      <section className="py-20 px-8 text-center bg-white/5">
         <h2 className="text-2xl font-black mb-12">Flexible Plans</h2>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {["Standard", "Elite"].map((plan, i) => (
               <div key={i} className="p-8 rounded-3xl glass text-left border-white/10">
                  <span className="text-[10px] uppercase tracking-widest font-black" style={{ color: config.style.primaryColor }}>{plan}</span>
                  <div className="text-3xl font-black mt-2 mb-6">${i === 0 ? "49" : "199"}<span className="text-xs opacity-40">/mo</span></div>
                  <ul className="space-y-3 mb-8 text-[11px] opacity-60">
                    <li>Custom AI Copywriting</li>
                    <li>Global Edge Deployment</li>
                    <li>24/7 Priority Support</li>
                  </ul>
                  <button className="w-full py-3 rounded-xl bg-white text-black font-black text-xs">Choose Plan</button>
               </div>
            ))}
         </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 border-t border-white/5 text-center">
         <p className="text-[10px] opacity-40 mb-2 font-medium tracking-widest">© 2026 {config.name}. All Rights Reserved.</p>
         <div className="flex flex-col gap-1 mt-4">
            <p className="text-[8px] opacity-20 uppercase tracking-[0.2em]">Copyright © VoiceToWebsite.com</p>
            <p className="text-[7px] opacity-10 max-w-xs mx-auto">Disclaimer: This is an AI generated preview. User is responsible for content accuracy and compliance. No refunds.</p>
         </div>
      </footer>
    </div>
  );
};
