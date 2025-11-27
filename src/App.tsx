
import React, { useState, useEffect } from 'react';
import { HeroScene, QuantumComputerScene } from './components/QuantumScene';
import { GenericMethodologyDiagram, GenericPerformanceChart } from './components/Diagrams';
import { ArrowDown, Menu, X, BookOpen, ExternalLink, Dna } from 'lucide-react';

const PAPER_CONFIG = {
  metadata: {
    title: "三维基因组学与精准生物学", 
    subtitle: "解析染色质三维空间构象与基因转录调控的精准关系",
    journal: "中国生物化学与分子生物学报 • 2018年4月",
    date: "2018",
    themeColor: "#0891b2",
  },
  links: {
    paperUrl: "http://cjbmb.bjmu.edu.cn/CN/10.13865/j.cnki.cjbmb.2018.04.01",
    codeUrl: "",
  },
  authors: [
    { name: "张玉波", role: "中国农业科学院" },
    { name: "Zhang Yu-Bo", role: "Agricultural Genome Institute" },
  ],
  content: {
    abstract: "三维基因组学是以研究真核生物核内基因组空间构象，及其对不同基因转录调控的生物学效应为主要研究内容的一个新的学科方向。它的研究重点是空间构象与基因转录调控间的关系。通过三维基因组学技术，科学家将能对基因组的折叠和空间构象、转录调控机制、复杂生物学性状、信号传导通路和基因组的运行机制等一系列重要问题进行更深入的探讨和研究，为系统解读生命百科全书和精准生物学的实施奠定坚实基础。",
    introduction: {
      title: "从一维到三维的跨越",
      highlightLetter: "3",
      text: "传统基因组学（如人类基因组计划 HGP）主要关注DNA的线性序列。然而，在狭小的细胞核内，2米长的DNA如何折叠成直径微米级的结构，并在时空上精准调控基因表达？",
      subText: "三维基因组学应运而生，它不再局限于线性序列，而是从空间结构（3D）角度解析DNA复制、转录调控及染色质交互的分子机制，揭示了基因组的“第四维”动态变化。"
    },
    methodology: {
      title: "核心技术体系",
      description: "以染色体构象捕获（3C）技术为基础，衍生出了一系列高通量技术（如Hi-C, ChIA-PET, ChromEMT）。这些技术使我们能够直接在全基因组水平上捕获基因与调控元件的相互作用。",
      details: "通过甲醛交联固定细胞核内的空间结构，经过酶切、邻近连接和高通量测序，我们可以构建出全基因组的互作图谱，解析拓扑相关结构域（TADs）和染色质环（Loops）。"
    },
    results: {
      title: "空间结构特征与发现",
      description: "研究揭示了染色质在核内呈分级有序折叠：从染色体疆域(Territories)到活跃/非活跃的A/B区隔，再到TADs和Loops。ChIA-PET更是成功构建了由启动子中心的转录调控网络。"
    },
    impact: {
      title: "赋能精准生物学",
      text1: "三维基因组学为解析复杂性状和疾病（如癌症）提供了全新视角。许多疾病相关的变异（GWAS位点）位于非编码区，通过三维互作，我们可以精准定位这些变异如何远程调控靶基因。",
      text2: "未来，“4D核体计划”将进一步引入时间维度，探索发育和疾病进程中的动态构象变化，为基因功能研究和精准医疗提供理论基础。",
      quote: "基因在不同转录元件/蛋白质分子相互作用时，可以呈现表达/关闭等不同模式，这是精准生物学的基础。",
      quoteAuthor: "张玉波, 2018"
    }
  },
  charts: {
    performanceMetrics: {
      labels: ["3C (基础)", "4C (一对多)", "5C (多对多)", "Hi-C (全对全)"],
      datasets: [
        { label: "互作检测范围 (Scope)", values: [20, 45, 70, 98], color: "#0891b2" }, 
        { label: "数据通量 (Throughput)", values: [15, 40, 65, 95], color: "#0ea5e9" } 
      ]
    }
  },
  visuals: {
    show3DBackground: true, 
  }
};

interface AuthorCardProps {
  name: string;
  role: string;
  delay: number;
}

const AuthorCard: React.FC<AuthorCardProps> = ({ name, role, delay }) => {
  return (
    <div className="flex flex-col group animate-fade-in-up items-center p-8 bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 w-full max-w-xs hover:border-nobel-gold/50" style={{ animationDelay: `${delay}s` }}>
      <h3 className="font-serif text-2xl text-stone-900 text-center mb-3">{name}</h3>
      <div className="w-12 h-0.5 bg-nobel-gold mb-4 opacity-60"></div>
      <p className="text-xs text-stone-500 font-bold uppercase tracking-widest text-center leading-relaxed">{role}</p>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white">
      
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-nobel-gold rounded-full flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm pb-1">
              <Dna size={18} />
            </div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              3D GENOMICS <span className="font-normal text-stone-500">{PAPER_CONFIG.metadata.date}</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            <a href="#introduction" onClick={scrollToSection('introduction')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Introduction</a>
            <a href="#methodology" onClick={scrollToSection('methodology')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Methodology</a>
            <a href="#results" onClick={scrollToSection('results')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Results</a>
            <a href="#impact" onClick={scrollToSection('impact')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Impact</a>
            <a 
              href={PAPER_CONFIG.links.paperUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-5 py-2 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-colors shadow-sm cursor-pointer flex items-center gap-2"
            >
              <span>View Paper</span>
              <ExternalLink size={14} />
            </a>
          </div>

          <button className="md:hidden text-stone-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#introduction" onClick={scrollToSection('introduction')}>Introduction</a>
            <a href="#methodology" onClick={scrollToSection('methodology')}>Methodology</a>
            <a href="#results" onClick={scrollToSection('results')}>Results</a>
            <a href="#impact" onClick={scrollToSection('impact')}>Impact</a>
            <a href={PAPER_CONFIG.links.paperUrl} target="_blank" className="px-6 py-3 bg-stone-900 text-white rounded-full">View Paper</a>
        </div>
      )}

      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        {PAPER_CONFIG.visuals.show3DBackground ? (
             <HeroScene />
        ) : (
            <div className="absolute inset-0 bg-gradient-to-b from-stone-100 to-[#F9F8F4]"></div>
        )}
        
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.92)_0%,rgba(249,248,244,0.6)_50%,rgba(249,248,244,0.3)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-block mb-4 px-3 py-1 border border-nobel-gold text-nobel-gold text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/30">
            {PAPER_CONFIG.metadata.journal}
          </div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-tight md:leading-[1.1] mb-8 text-stone-900 drop-shadow-sm">
            {PAPER_CONFIG.metadata.title} <br/>
            <span className="italic font-normal text-stone-600 text-2xl md:text-4xl block mt-6">{PAPER_CONFIG.metadata.subtitle}</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-stone-700 font-light leading-relaxed mb-12">
            {PAPER_CONFIG.content.abstract.substring(0, 150)}...
          </p>
          
          <div className="flex justify-center">
             <a href="#introduction" onClick={scrollToSection('introduction')} className="group flex flex-col items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer">
                <span>SCROLL TO EXPLORE</span>
                <span className="p-2 border border-stone-300 rounded-full group-hover:border-stone-900 transition-colors bg-white/50">
                    <ArrowDown size={16} />
                </span>
             </a>
          </div>
        </div>
      </header>

      <main>
        <section id="introduction" className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4">
              <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">Background</div>
              <h2 className="font-serif text-4xl mb-6 leading-tight text-stone-900">{PAPER_CONFIG.content.introduction.title}</h2>
              <div className="w-16 h-1 bg-nobel-gold mb-6"></div>
            </div>
            <div className="md:col-span-8 text-lg text-stone-600 leading-relaxed space-y-6">
              <p>
                <span className="text-5xl float-left mr-3 mt-[-8px] font-serif text-nobel-gold">{PAPER_CONFIG.content.introduction.highlightLetter}</span>
                {PAPER_CONFIG.content.introduction.text}
              </p>
              <p>
                <strong className="text-stone-900 font-medium">{PAPER_CONFIG.metadata.title}</strong> {PAPER_CONFIG.content.introduction.subText}
              </p>
            </div>
          </div>
        </section>

        <section id="methodology" className="py-24 bg-white border-t border-stone-100">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-100 text-stone-600 text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-200">
                            <BookOpen size={14}/> METHODOLOGY
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">{PAPER_CONFIG.content.methodology.title}</h2>
                        <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                           {PAPER_CONFIG.content.methodology.description}
                        </p>
                        <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                            {PAPER_CONFIG.content.methodology.details}
                        </p>
                    </div>
                    <div>
                        <GenericMethodologyDiagram />
                    </div>
                </div>
            </div>
        </section>

        <section id="results" className="py-24 bg-[#F9F8F4]">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-12">
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">{PAPER_CONFIG.content.results.title}</h2>
                    <p className="text-lg text-stone-600 leading-relaxed">
                        {PAPER_CONFIG.content.results.description}
                    </p>
                </div>
                <div className="max-w-4xl mx-auto">
                    <GenericPerformanceChart 
                        title={PAPER_CONFIG.content.results.title}
                        labels={PAPER_CONFIG.charts.performanceMetrics.labels}
                        datasets={PAPER_CONFIG.charts.performanceMetrics.datasets}
                    />
                </div>
            </div>
        </section>

        <section id="impact" className="py-24 bg-white border-t border-stone-200">
             <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-5 relative">
                    <div className="aspect-square bg-[#F5F4F0] rounded-xl overflow-hidden relative border border-stone-200 shadow-inner">
                        {PAPER_CONFIG.visuals.show3DBackground ? <QuantumComputerScene /> : <div className="w-full h-full bg-stone-200 flex items-center justify-center text-stone-400 font-serif italic">Abstract Visualization</div>}
                    </div>
                </div>
                <div className="md:col-span-7 flex flex-col justify-center">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">IMPACT</div>
                    <h2 className="font-serif text-4xl mb-6 text-stone-900">{PAPER_CONFIG.content.impact.title}</h2>
                    <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                        {PAPER_CONFIG.content.impact.text1}
                    </p>
                    <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                        {PAPER_CONFIG.content.impact.text2}
                    </p>
                    
                    <div className="p-6 bg-[#F9F8F4] border border-stone-200 rounded-lg border-l-4 border-l-nobel-gold">
                        <p className="font-serif italic text-xl text-stone-800 mb-4">
                            "{PAPER_CONFIG.content.impact.quote}"
                        </p>
                        <span className="text-sm font-bold text-stone-500 tracking-wider uppercase">— {PAPER_CONFIG.content.impact.quoteAuthor}</span>
                    </div>
                </div>
             </div>
        </section>

        <section id="authors" className="py-24 bg-[#F5F4F0] border-t border-stone-300">
           <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">RESEARCH TEAM</div>
                    <h2 className="font-serif text-3xl md:text-5xl mb-4 text-stone-900">Contributors</h2>
                    <p className="text-stone-500 max-w-2xl mx-auto">{PAPER_CONFIG.metadata.journal}</p>
                </div>
                
                <div className="flex flex-wrap gap-6 justify-center">
                    {PAPER_CONFIG.authors.map((author, index) => (
                        <AuthorCard 
                            key={index}
                            name={author.name} 
                            role={author.role} 
                            delay={index * 0.1} 
                        />
                    ))}
                </div>
           </div>
        </section>

      </main>

      <footer className="bg-stone-900 text-stone-400 py-16">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <div className="text-white font-serif font-bold text-2xl mb-2">{PAPER_CONFIG.metadata.title}</div>
                <p className="text-sm">{PAPER_CONFIG.metadata.subtitle}</p>
            </div>
            <div className="flex gap-4">
               {PAPER_CONFIG.links.codeUrl && (
                 <a href={PAPER_CONFIG.links.codeUrl} className="text-stone-400 hover:text-white transition-colors uppercase text-xs font-bold tracking-widest">Code</a>
               )}
               <a href={PAPER_CONFIG.links.paperUrl} className="text-stone-400 hover:text-white transition-colors uppercase text-xs font-bold tracking-widest">Paper</a>
            </div>
        </div>
        <div className="text-center mt-12 text-xs text-stone-600">
            Based on research published in {PAPER_CONFIG.metadata.journal}. Visualization generated by AI.
        </div>
      </footer>
    </div>
  );
};

export default App;
