
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, GitMerge, FileText, Database, ArrowRight, Dna, Scissors, Microscope } from 'lucide-react';

export const GenericMethodologyDiagram: React.FC = () => {
  return (
    <div className="flex flex-col items-center p-8 bg-[#F5F4F0] rounded-xl border border-stone-200 my-8">
      <h3 className="font-serif text-xl mb-4 text-stone-900">Experimental Workflow (Hi-C)</h3>
      <p className="text-sm text-stone-600 mb-8 text-center max-w-md">
        An overview of the chromatin conformation capture pipeline.
      </p>

      <div className="w-full max-w-md flex flex-col gap-4">
          <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-lg border border-stone-300 flex items-center justify-center shadow-sm">
                  <Scissors className="text-stone-500" />
              </div>
              <ArrowRight className="text-stone-300" />
              <div className="flex-1 p-4 bg-white rounded-lg border border-stone-300 shadow-sm">
                  <h4 className="font-bold text-stone-800 text-sm">Crosslinking & Digestion</h4>
                  <p className="text-xs text-stone-500 mt-1">Fixing chromatin in 3D space and digesting with restriction enzymes.</p>
              </div>
          </div>

          <div className="flex items-center gap-4 pl-8">
               <ArrowRight className="text-stone-300 rotate-90" />
          </div>

          <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-stone-900 rounded-lg border border-stone-800 flex items-center justify-center shadow-lg relative overflow-hidden">
                  <Dna className="text-nobel-gold relative z-10" />
                  <div className="absolute inset-0 bg-nobel-gold/10 animate-pulse"></div>
              </div>
              <ArrowRight className="text-stone-300" />
              <div className="flex-1 p-4 bg-stone-900 rounded-lg border border-stone-800 shadow-lg">
                  <h4 className="font-bold text-white text-sm">Proximity Ligation</h4>
                  <p className="text-xs text-stone-400 mt-1">Ligating adjacent DNA ends to capture spatial interactions.</p>
              </div>
          </div>

           <div className="flex items-center gap-4 pl-8">
               <ArrowRight className="text-stone-300 rotate-90" />
          </div>

          <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-lg border border-stone-300 flex items-center justify-center shadow-sm">
                  <Microscope className="text-stone-500" />
              </div>
              <ArrowRight className="text-stone-300" />
              <div className="flex-1 p-4 bg-white rounded-lg border border-stone-300 shadow-sm">
                  <h4 className="font-bold text-stone-800 text-sm">Sequencing & Mapping</h4>
                  <p className="text-xs text-stone-500 mt-1">High-throughput sequencing to generate the 3D interaction map.</p>
              </div>
          </div>

      </div>
    </div>
  );
};

interface GenericChartProps {
    title: string;
    labels: string[];
    datasets: {
        label: string;
        values: number[];
        color: string;
    }[];
}

export const GenericPerformanceChart: React.FC<GenericChartProps> = ({ title, labels, datasets }) => {
    const allValues = datasets.flatMap(d => d.values);
    const maxValue = Math.max(...allValues) * 1.2;

    return (
        <div className="flex flex-col md:flex-row gap-8 items-start p-8 bg-stone-900 text-stone-100 rounded-xl my-8 border border-stone-800 shadow-lg">
            <div className="flex-1 min-w-[240px]">
                <h3 className="font-serif text-xl mb-2 text-nobel-gold">Technology Comparison</h3>
                <p className="text-stone-400 text-sm mb-6 leading-relaxed">
                    Overview of different 3D genomics technologies and their capabilities.
                </p>
                
                <div className="flex flex-col gap-3">
                    {datasets.map((d, i) => (
                         <div key={i} className="flex items-center gap-2 text-sm text-stone-300">
                             <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }}></div>
                             <span>{d.label}</span>
                         </div>
                    ))}
                </div>

                <div className="mt-8 font-mono text-xs text-stone-500 flex items-center gap-2">
                    <BarChart2 size={14} className="text-nobel-gold" /> 
                    <span>CAPABILITY INDEX (NORMALIZED)</span>
                </div>
            </div>
            
            <div className="relative w-full md:w-2/3 h-72 bg-stone-800/50 rounded-xl border border-stone-700/50 p-6 flex items-end justify-between gap-4">
                <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none opacity-10">
                   <div className="w-full h-[1px] bg-stone-400"></div>
                   <div className="w-full h-[1px] bg-stone-400"></div>
                   <div className="w-full h-[1px] bg-stone-400"></div>
                   <div className="w-full h-[1px] bg-stone-400"></div>
                </div>

                {labels.map((label, labelIndex) => (
                    <div key={labelIndex} className="flex-1 h-full flex flex-col justify-end items-center gap-1 group">
                         <div className="w-full flex justify-center items-end gap-1 h-full relative">
                            {datasets.map((dataset, dsIndex) => (
                                <div key={dsIndex} className="relative flex-1 flex items-end h-full group/bar">
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-opacity bg-stone-900 text-white text-[10px] py-1 px-2 rounded border border-stone-700 pointer-events-none z-10 whitespace-nowrap">
                                        {dataset.values[labelIndex]}
                                    </div>
                                    <motion.div 
                                        className="w-full rounded-t-sm"
                                        style={{ backgroundColor: dataset.color }}
                                        initial={{ height: 0 }}
                                        whileInView={{ height: `${(dataset.values[labelIndex] / maxValue) * 100}%` }}
                                        viewport={{ once: true }}
                                        transition={{ type: "spring", stiffness: 50, damping: 10, delay: dsIndex * 0.1 }}
                                    />
                                </div>
                            ))}
                         </div>
                         <div className="h-6 flex items-center text-[10px] font-bold text-stone-500 uppercase tracking-wider text-center leading-tight">
                            {label}
                         </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
