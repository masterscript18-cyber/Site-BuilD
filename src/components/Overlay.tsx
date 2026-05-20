import { useState, useEffect } from 'react';
import { useAppState, Section } from '../store';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  Mouse, 
  Layers, 
  ArrowRight, 
  Users, 
  Compass, 
  Cpu, 
  Minimize2, 
  ExternalLink,
  ChevronRight,
  Sparkles as SparklesIcon,
  X
} from 'lucide-react';
import { presentations } from '../data/content';

// Sections order to navigate cleanly around the 360-degree orbital dial
const SECTIONS: { key: Section; num: string; label: string; sector: string }[] = [
  { key: 'intro', num: '01', label: 'Apresentação', sector: 'Atelier Lead' },
  { key: 'agency', num: '02', label: 'BuilD.Agency', sector: 'Interiores' },
  { key: 'design', num: '03', label: 'BuilD.design', sector: 'Branding & Craft' },
  { key: 'studio', num: '04', label: 'BuilD.Studio', sector: 'Mobiliário' },
  { key: 'creative', num: '05', label: 'BuilD.Creative', sector: 'Inteligência Artificial' },
];

const LogoIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 80.37 92.26" className={`${className} select-none tracking-normal mr-2 inline-block`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill="#ffffff" d="M65.71,85.18c-5.89,4.36-12.72,7.01-20.03,7.02l-31.09.06c-.79,0-1.37-.37-1.86-.92L.84,77.83c-.56-.64-.84-1.09-.84-2.02V2C0,.91.72,0,1.87,0l46.74.07c11.61.02,21.99,10.36,21.4,22.55-.11,2.19-.62,4.24-1.34,6.31,16.75,15.67,15.29,42.41-2.96,56.24ZM64.97,26.08c1.54-5.35.27-10.9-3.17-15.12-3.38-4.1-8.38-6.47-13.74-6.63H6.1s12.81,17.2,12.81,17.2h32.44c4.94.22,9.47,1.72,13.61,4.55ZM15.68,37.94v-14.17S4.42,8.74,4.42,8.74v29.2s11.26,0,11.26,0ZM63.35,29.88c-3.45-2.77-7.59-4.33-12-4.45h-31.75s0,12.51,0,12.51h30.66c5.43-.32,10.3-3.4,13.09-8.06ZM19.6,75.91v12.04s25.61,0,25.61,0c18.74-.55,32.52-17.4,30.55-35.78-.88-7.26-3.99-14.06-9.13-19.3-2.15,3.08-4.82,5.52-8.19,7.14,2.84,1.38,5.18,3.28,7.04,5.75,3.87,5.08,4.91,11.67,2.78,17.71-2.64,7.25-9.54,12.19-17.29,12.43l-31.35.02ZM15.68,41.81H4.41v29.92s11.27,0,11.27,0v-29.92ZM63.51,64.27c3.15-5.73,2.19-12.63-2.2-17.4-3.17-3.37-7.58-5.19-12.28-5.05h-29.44s0,30.24,0,30.24h29.57c5.92.33,11.38-2.64,14.35-7.79ZM15.68,75.9l-10.76.02,10.75,12.09v-12.1Z"/>
    <path fill="#8c7df0" d="M64.97,26.08c-4.14-2.82-8.68-4.33-13.61-4.55H18.91S6.1,4.33,6.1,4.33h41.96c5.35.16,10.36,2.53,13.74,6.63,3.44,4.22,4.71,9.77,3.17,15.12Z"/>
    <polygon fill="#cbd815" points="15.68 75.9 15.66 88 4.91 75.91 15.68 75.9"/>
  </svg>
);

export function Overlay() {
  const { currentSection, setCurrentSection } = useAppState();
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'curators'>('details');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isRoom = currentSection !== 'corridor';

  // Find current index
  const currentIndex = SECTIONS.findIndex(s => s.key === currentSection);

  // Navigate next / prev smoothly
  const handleNextRoom = () => {
    if (currentIndex < SECTIONS.length - 1) {
      setCurrentSection(SECTIONS[currentIndex + 1].key);
      setActiveTab('details');
    } else {
      setCurrentSection('corridor');
    }
  };

  const handlePrevRoom = () => {
    if (currentIndex > 0) {
      setCurrentSection(SECTIONS[currentIndex - 1].key);
      setActiveTab('details');
    } else {
      setCurrentSection('corridor');
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-50 font-sans text-white">
      
      {/* ================= PORTFOLIO HUB OVERVIEW HUD ================= */}
      <AnimatePresence>
        {!isRoom && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 flex flex-col justify-between p-8 md:p-12 pointer-events-none"
          >
            {/* Top Bar Navigation */}
            <div className="w-full flex justify-between items-start pointer-events-auto">
              <div className="flex flex-col">
                <div className="flex items-center">
                  <LogoIcon />
                  <span className="text-2xl font-light tracking-[0.05em] font-display">
                    Buil<span className="font-bold text-[#8c7df0]">D.</span>
                  </span>
                </div>

                {/* Mobile hamburger menu trigger directly below the logo */}
                <div className="lg:hidden mt-3 relative pointer-events-auto">
                  <button 
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="flex flex-col space-y-1.5 p-2 px-2.5 rounded-lg bg-black/50 border border-white/10 shadow-lg active:scale-95 duration-100 cursor-pointer"
                    aria-label="Menu"
                  >
                    <div className="w-5.5 h-0.5 bg-white rounded-full transition-transform" />
                    <div className="w-5.5 h-0.5 bg-[#cbd815] rounded-full" />
                    <div className="w-5.5 h-0.5 bg-[#8c7df0] rounded-full transition-transform" />
                  </button>

                  {/* Dropdown with sections on mobile */}
                  <AnimatePresence>
                    {isMobileMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 mt-2 w-60 bg-[#06080c]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-2xl z-50 flex flex-col space-y-2"
                      >
                        {SECTIONS.map((sec) => (
                          <button
                            key={sec.key}
                            onClick={() => {
                              setCurrentSection(sec.key);
                              setIsMobileMenuOpen(false);
                            }}
                            className={`flex items-center justify-between w-full text-left px-3.5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
                              currentSection === sec.key 
                                ? 'bg-[#cbd815]/10 text-[#cbd815] border border-[#cbd815]/20' 
                                : 'text-white/70 hover:text-white hover:bg-white/5 border border-transparent'
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              <span className="text-[10px] font-mono text-[#cbd815] font-semibold">{sec.num}</span>
                              <span className="text-xs uppercase tracking-wider font-light">{sec.label}</span>
                            </div>
                            {currentSection === sec.key && (
                              <div className="w-1.5 h-1.5 rounded-full bg-[#cbd815]" />
                            )}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Minimalist interactive jump coordinate nodes styled with brand colors (Desktop) */}
              <div className="hidden lg:flex items-center space-x-8 bg-black/40 backdrop-blur-md border border-white/5 py-3 px-6 rounded-full text-xs">
                {SECTIONS.map((sec) => (
                  <button
                    key={sec.key}
                    onClick={() => setCurrentSection(sec.key)}
                    className="group flex items-center space-x-2 text-white/40 hover:text-white transition-all cursor-pointer"
                  >
                    <span className="text-[10px] text-[#cbd815] font-semibold opacity-60 group-hover:opacity-100 font-mono">{sec.num}</span>
                    <span className="tracking-[0.15em] uppercase font-light text-[11px]">{sec.label.replace('BuilD.', '')}</span>
                  </button>
                ))}
              </div>

              {/* Replacing ESTÉTICA & ARQUITETURA and PAVILHÃO SPATIAL with clickable direct brand contacts */}
              <div className="text-right flex flex-col items-end space-y-1.5 text-[11px] tracking-[0.1em] font-light">
                <a 
                  href="mailto:contato@letsbuild.com.br" 
                  className="hover:text-[#cbd815] text-[#cbd815] font-medium transition-colors cursor-pointer"
                >
                  contato@letsbuild.com.br
                </a>
                <a 
                  href="https://wa.me/5521972786274" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#cbd815] text-white/50 transition-colors cursor-pointer"
                >
                  WhatsApp +55 21 97278 6274
                </a>
                <a 
                  href="https://www.instagram.com/lets__build/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#cbd815] text-white/50 transition-colors cursor-pointer"
                >
                  @lets__build
                </a>
              </div>
            </div>

            {/* Bottom Section: Center feedback ONLY */}
            <div className="w-full flex justify-center items-end">
              {/* Immersive Scroll Feedback designed in brand highlights */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="flex flex-col items-center justify-center text-center pb-2 pointer-events-auto"
              >
                <div className="bg-black/50 backdrop-blur-md border border-white/10 px-8 py-4.5 rounded-2xl flex flex-col items-center shadow-lg shadow-black/40">
                  <div className="relative mb-2.5">
                    <Mouse className="w-5 h-5 text-[#cbd815] animate-bounce" />
                    <div className="absolute -inset-1 bg-[#8c7df0]/10 rounded-full blur-sm -z-1" />
                  </div>
                  <span className="text-[10px] font-semibold tracking-[0.35em] text-white/95 uppercase">ROTE O PAVILHÃO</span>
                  <span className="text-[9px] text-[#cbd815] mt-1.5 uppercase tracking-widest font-mono font-medium">use o scroll ou deslize</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ================= BREATHTAKING BENTO EXHIBITION VIEW ================= */}
      <AnimatePresence>
        {isRoom && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 pointer-events-auto bg-[#040508]/85 backdrop-blur-xl overflow-y-auto no-scrollbar"
          >
            {/* Upper navigational bridge */}
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-4 sm:py-6 flex items-center justify-between border-b border-white/5">
              <button 
                onClick={() => setCurrentSection('corridor')}
                className="group flex items-center space-x-2 sm:space-x-3 text-white/60 hover:text-white transition-all duration-300 cursor-pointer pointer-events-auto"
              >
                <div className="p-2 sm:p-2.5 bg-white/5 rounded-full group-hover:bg-white/10 group-hover:scale-105 border border-white/10 duration-300">
                  <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#cbd815]" />
                </div>
                <span className="hidden sm:inline font-semibold tracking-[0.2em] uppercase text-[10px] sm:text-[11px]">Voltar ao Observatório</span>
                <span className="sm:hidden font-semibold tracking-[0.2em] uppercase text-[10px]">Voltar</span>
              </button>

              <div className="flex items-center space-x-2.5 sm:space-x-4 text-white pointer-events-auto">
                <div className="flex items-center">
                  <LogoIcon className="w-5.5 h-5.5 sm:w-7 sm:h-7" />
                  <span className="text-lg sm:text-2xl font-light tracking-wide font-display text-white select-none">Buil<span className="font-bold text-[#8c7df0]">D.</span></span>
                </div>
                <button 
                  onClick={() => setCurrentSection('corridor')}
                  className="p-1.5 sm:p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-[#cbd815] transition-colors cursor-pointer border border-white/10"
                  aria-label="Voltar"
                >
                  <X className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
                </button>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-12">
              {/* Grid content split: 1/3 curated sidebar metadata, 2/3 storytelling portfolio content */}
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                
                {/* --- LEFT COLUMN: 1/3 ATELIER METADATA BANNER --- */}
                <div className="lg:col-span-4 lg:sticky lg:top-10 space-y-8">
                  <div className="p-8 bg-gradient-to-b from-white/[0.03] to-[#0a0c12]/60 border border-white/10 rounded-3xl relative overflow-hidden backdrop-blur-md">
                    
                    {/* Glowing highlight orb in brand purple */}
                    <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#8c7df0]/15 rounded-full blur-2xl" />

                    <div className="flex justify-between items-start mb-6">
                      <div className="text-xs font-mono text-[#cbd815] font-semibold uppercase tracking-widest bg-[#cbd815]/10 border border-[#cbd815]/25 px-3 py-1 rounded-md">
                        GUEST CARD • {SECTIONS[currentIndex]?.num}
                      </div>
                      <Layers className="w-4 h-4 text-[#8c7df0]" />
                    </div>

                    <h4 className="text-[11px] uppercase tracking-[0.3em] text-white/40 font-bold mb-2">ESPECIFICAÇÃO DE CURADORIA</h4>
                    <h2 className="text-3xl font-display font-light text-white tracking-wide mb-6">
                      {presentations[currentSection]?.title}
                    </h2>

                    <div className="space-y-4 text-xs tracking-wide">
                      <div className="flex justify-between py-2.5 border-b border-white/5">
                        <span className="text-white/40 uppercase">EXPOSITOR</span>
                        <span className="text-white/95 font-medium">BuilD. Atelier</span>
                      </div>
                      <div className="flex justify-between py-2.5 border-b border-white/5">
                        <span className="text-white/40 uppercase">DIVISÃO</span>
                        <span className="text-[#cbd815] text-right font-semibold">{SECTIONS[currentIndex]?.sector}</span>
                      </div>
                      <div className="flex justify-between py-2.5 border-b border-white/5">
                        <span className="text-white/40 uppercase">DIRETRIZ VISUAL</span>
                        <span className="text-white/80">Vidro Fosco, Neon Purpura & Lime</span>
                      </div>
                      <div className="flex justify-between py-2.5 border-b border-white/5">
                        <span className="text-white/40 uppercase">DISPOSITIVO</span>
                        <span className="text-[#cbd815] flex items-center gap-1.5 font-medium">
                          <span className="w-1.5 h-1.5 bg-[#cbd815] rounded-full animate-pulse" />
                          Holograma Ativo
                        </span>
                      </div>
                    </div>

                    {/* Exquisite Brand Quote */}
                    <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs tracking-wide text-white/50 italic font-serif leading-relaxed">
                      "Projetamos para marcas que buscam destaque estético — onde o minimalismo geométrico e a inovação geram experiências memoráveis."
                    </div>
                  </div>

                  {/* Navigation tabs inside left sidebar */}
                  <div className="flex bg-white/[0.02] border border-white/5 p-1 rounded-xl">
                    <button 
                      onClick={() => setActiveTab('details')}
                      className={`flex-1 text-center text-[10px] py-2.5 uppercase tracking-widest rounded-lg font-semibold transition-colors ${activeTab === 'details' ? 'bg-[#cbd815]/10 text-[#cbd815] border border-[#cbd815]/20' : 'text-white/40 hover:text-white'}`}
                    >
                      Detalhes
                    </button>
                    <button 
                      onClick={() => setActiveTab('specs')}
                      className={`flex-1 text-center text-[10px] py-2.5 uppercase tracking-widest rounded-lg font-semibold transition-colors ${activeTab === 'specs' ? 'bg-[#cbd815]/10 text-[#cbd815] border border-[#cbd815]/20' : 'text-white/40 hover:text-white'}`}
                    >
                      Ficha Técnica
                    </button>
                    <button 
                      onClick={() => setActiveTab('curators')}
                      className={`flex-1 text-center text-[10px] py-2.5 uppercase tracking-widest rounded-lg font-semibold transition-colors ${activeTab === 'curators' ? 'bg-[#cbd815]/10 text-[#cbd815] border border-[#cbd815]/20' : 'text-white/40 hover:text-white'}`}
                    >
                      Autores
                    </button>
                  </div>
                </div>

                {/* --- RIGHT COLUMN: 2/3 DETAIL CARD AND STORIES --- */}
                <div className="lg:col-span-8 space-y-8">
                  
                  {/* Container for animated content switching */}
                  <div className="p-8 md:p-12 bg-[#090b10]/60 border border-white/5 rounded-3xl min-h-[480px] backdrop-blur-md">
                    
                    <AnimatePresence mode="wait">
                      {activeTab === 'details' && (
                        <motion.div
                          key="details"
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -15 }}
                          transition={{ duration: 0.4 }}
                          className="space-y-8"
                        >
                          {/* Rich header */}
                          <div className="space-y-4">
                            <span className="text-xs uppercase tracking-[0.4em] text-[#8c7df0] font-bold">{presentations[currentSection]?.subtitle}</span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-light tracking-wide text-white leading-tight">
                              {presentations[currentSection]?.title}
                            </h1>
                          </div>

                          <div className="w-20 h-[2px] bg-gradient-to-r from-[#8c7df0] to-[#cbd815]" />

                          {/* Story Narrative */}
                          <div className="space-y-6 text-sm md:text-base leading-relaxed text-white/80 font-light">
                            {presentations[currentSection]?.content.map((paragraph, i) => (
                              <p key={i} className="first-letter:text-2xl first-letter:text-[#cbd815] first-letter:font-bold first-letter:font-display first-letter:mr-2">
                                {paragraph}
                              </p>
                            ))}
                          </div>

                          {/* Dynamic Division features */}
                          {presentations[currentSection]?.features && (
                            <div className="border-t border-white/5 pt-8 mt-10 space-y-6">
                              <h3 className="text-xs font-display tracking-[0.3em] text-[#cbd815] uppercase font-bold">Inovação Complementar</h3>
                              <div className="grid md:grid-cols-2 gap-6">
                                {presentations[currentSection]?.features.map((feat, i) => (
                                  <div 
                                    key={i} 
                                    className="p-6 bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 rounded-2xl transition-all duration-300 group"
                                  >
                                    <div className="w-9 h-9 bg-[#cbd815]/10 text-[#cbd815] rounded-xl flex items-center justify-center mb-4 border border-[#cbd815]/20 group-hover:scale-110 transition-transform">
                                      {i === 0 ? <Compass className="w-4.5 h-4.5" /> : <SparklesIcon className="w-4.5 h-4.5" />}
                                    </div>
                                    <h4 className="text-base font-display font-semibold mb-2 text-white group-hover:text-[#cbd815] transition-colors">{feat.title}</h4>
                                    <p className="text-xs text-white/60 leading-relaxed font-light">{feat.desc}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}

                      {activeTab === 'specs' && (
                        <motion.div
                          key="specs"
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -15 }}
                          transition={{ duration: 0.4 }}
                          className="space-y-6"
                        >
                          <div className="space-y-2">
                            <span className="text-xs uppercase tracking-[0.4em] text-[#8c7df0] font-bold">MÉTRICAS TÉCNICAS</span>
                            <h2 className="text-3.5xl font-display font-light">Estrutura e Concepção Espacial</h2>
                          </div>
                          
                          <div className="w-20 h-[2px] bg-gradient-to-r from-[#8c7df0] to-[#cbd815]" />

                          <div className="grid md:grid-cols-2 gap-6 pt-4">
                            <div className="p-6 bg-white/[0.01] border border-white/5 rounded-xl space-y-4">
                              <h3 className="text-xs font-display tracking-[0.2em] text-[#cbd815] uppercase font-bold">PLATAFORMA INTEGRADA</h3>
                              <ul className="space-y-3.5 text-xs text-white/70">
                                <li className="flex justify-between border-b border-white/5 pb-2">
                                  <span>Deck Espacial</span>
                                  <span className="text-white font-medium">Placa de Cristal Jateado</span>
                                </li>
                                <li className="flex justify-between border-b border-white/5 pb-2">
                                  <span>Estrutura de Base</span>
                                  <span className="text-white font-medium">Carbono & Latão Polido</span>
                                </li>
                                <li className="flex justify-between border-b border-white/5 pb-2">
                                  <span>Sinalização Neon</span>
                                  <span className="text-white font-medium">Luminâncias 360° Circulares</span>
                                </li>
                                <li className="flex justify-between pb-2">
                                  <span>Transmissão de Luz</span>
                                  <span className="text-white font-medium">Filtro de Refração IOR 1.65</span>
                                </li>
                              </ul>
                            </div>

                            <div className="p-6 bg-white/[0.01] border border-white/5 rounded-xl space-y-4">
                              <h3 className="text-xs font-display tracking-[0.2em] text-[#cbd815] uppercase font-bold">MÉTODOS AMBIENTAIS</h3>
                              <ul className="space-y-3.5 text-xs text-white/70">
                                <li className="flex justify-between border-b border-white/5 pb-2">
                                  <span>Simulação 3D</span>
                                  <span className="text-white font-medium">Foco em Vetor Perpendicular</span>
                                </li>
                                <li className="flex justify-between border-b border-white/5 pb-2">
                                  <span>Paleta Estética</span>
                                  <span className="text-white font-medium">Royal Purple & Bright Lime</span>
                                </li>
                                <li className="flex justify-between border-b border-white/5 pb-2">
                                  <span>Geometria Central</span>
                                  <span className="text-white font-medium">Modelo 3D Extrusado do Logo B</span>
                                </li>
                                <li className="flex justify-between pb-2">
                                  <span>Efeito Estelar</span>
                                  <span className="text-white font-medium">Dual-Color Drifting Sparkles</span>
                                </li>
                              </ul>
                            </div>
                          </div>

                          <div className="p-6 bg-[#cbd815]/5 border border-[#cbd815]/15 rounded-xl flex items-start space-x-4 mt-6">
                            <Cpu className="w-5 h-5 text-[#cbd815] shrink-0 mt-0.5" />
                            <div>
                              <h4 className="text-xs font-display uppercase tracking-wider text-[#cbd815] font-bold mb-1">Tecnologia Tridimensional Exclusiva</h4>
                              <p className="text-xs text-white/60 leading-relaxed font-light">
                                Nossa plataforma utiliza rendering virtual real-time em shaders personalizados de transmissão de luz, simulando o comportamento de placas de vidro polido e emissões luminescentes nas cores oficiais da marca.
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeTab === 'curators' && (
                        <motion.div
                          key="curators"
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -15 }}
                          transition={{ duration: 0.4 }}
                          className="space-y-6"
                        >
                          <div className="space-y-2">
                            <span className="text-xs uppercase tracking-[0.4em] text-[#8c7df0] font-bold">EQUIPE DOS EXPONENTES</span>
                            <h2 className="text-3.5xl font-display font-light">Fundadores & Mentes por trás da BuilD.</h2>
                          </div>

                          <div className="w-20 h-[2px] bg-gradient-to-r from-[#8c7df0] to-[#cbd815]" />

                          <div className="grid md:grid-cols-2 gap-8 pt-4">
                            <div className="p-6 bg-white/[0.01] hover:bg-white/[0.03] border border-white/10 rounded-2xl transition-all">
                              <div className="flex items-center space-x-4 mb-4">
                                <div className="w-10 h-10 bg-[#cbd815]/10 rounded-full flex items-center justify-center text-[#cbd815] font-bold font-display border border-[#cbd815]/20">
                                  CB
                                </div>
                                <div>
                                  <h3 className="text-sm font-display font-semibold">Carla Brasil</h3>
                                  <span className="text-[10px] text-white/40 tracking-wider uppercase font-semibold">Spatial Design Principal</span>
                                </div>
                              </div>
                              <p className="text-xs text-white/60 leading-relaxed font-light">
                                Arquiteta consagrada pelo rigor estético e por composições limpas sob vidro e metal. Carla lidera a modelagem espacial e as diretrizes físicas de todas as verticais do ecossistema BuilD.
                              </p>
                            </div>

                            <div className="p-6 bg-white/[0.01] hover:bg-white/[0.03] border border-white/10 rounded-2xl transition-all">
                              <div className="flex items-center space-x-4 mb-4">
                                <div className="w-10 h-10 bg-[#8c7df0]/10 rounded-full flex items-center justify-center text-[#8c7df0] font-bold font-display border border-[#8c7df0]/20">
                                  LG
                                </div>
                                <div>
                                  <h3 className="text-sm font-display font-semibold">Leonardo Gudel</h3>
                                  <span className="text-[10px] text-white/40 tracking-wider uppercase font-semibold">Narrativa & Identity Strategist</span>
                                </div>
                              </div>
                              <p className="text-xs text-white/60 leading-relaxed font-light">
                                Estrategista narrativo encarregado de injetar alma e posicionamento estratégico internacional em cada marca concebida. Leonardo defende que toda identidade deve ser inesquecível e emocional.
                              </p>
                            </div>
                          </div>

                          <div className="text-xs text-white/40 pt-4 text-center">
                            Deseja desenhar seu próximo marco conosco? <span className="text-[#cbd815] underline cursor-pointer hover:text-white transition-colors ml-1 font-semibold">Agende uma conversa estratégica</span>.
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>

                  {/* Room Navigation Buttons: walk to adjacent rooms instantly */}
                  <div className="flex flex-col sm:flex-row justify-between items-center bg-black/45 border border-white/5 p-4 rounded-2xl gap-4">
                    <button 
                      onClick={handlePrevRoom}
                      disabled={currentIndex === 0}
                      className="w-full sm:w-auto flex items-center justify-center space-x-2.5 px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white border border-white/5 hover:border-white/10 duration-200 text-xs uppercase tracking-widest disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <ChevronLeft className="w-4 h-4 text-[#cbd815]" />
                      <span>Voltar sala anterior</span>
                    </button>

                    <button 
                      onClick={() => setCurrentSection('corridor')}
                      className="group flex items-center justify-center space-x-1.5 text-white/40 hover:text-[#cbd815] text-xs uppercase tracking-[0.25em] py-2 transition-colors cursor-pointer"
                    >
                      <Minimize2 className="w-3.5 h-3.5" />
                      <span>Fechar & Observar</span>
                    </button>

                    <button 
                      onClick={handleNextRoom}
                      className="w-full sm:w-auto flex items-center justify-center space-x-2.5 px-8 py-3.5 bg-gradient-to-r from-[#cbd815] to-[#ecef85] hover:brightness-110 text-black duration-300 font-bold text-xs uppercase tracking-widest"
                    >
                      <span>{currentIndex < SECTIONS.length - 1 ? 'Próxima sala' : 'Finalizar Tour'}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
