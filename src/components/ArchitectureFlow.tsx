'use client';

import { motion } from 'framer-motion';
import { Shield, Database, Route, Bot, ArrowRight } from 'lucide-react';

const steps = [
  { icon: Shield, label: 'Tier-1 Fast PII Scan', desc: 'Aho-Corasick + Presidio' },
  { icon: Database, label: 'Semantic Cache', desc: 'Intelligent caching' },
  { icon: Route, label: 'Router', desc: 'Fail-closed geo-routing' },
  { icon: Bot, label: 'Target LLM', desc: 'OpenAI, Anthropic, etc.' }
];

const ArchitectureFlow = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent"
        >
          Request Flow Architecture
        </motion.h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex items-center"
            >
              <div className="glass-card rounded-lg p-6 text-center min-w-[200px]">
                <step.icon className="w-12 h-12 mx-auto mb-4 text-cyan-400" />
                <h3 className="text-lg font-semibold mb-2">{step.label}</h3>
                <p className="text-sm text-gray-400">{step.desc}</p>
              </div>
              {index < steps.length - 1 && (
                <ArrowRight className="w-8 h-8 text-lime-400 mx-4 hidden md:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArchitectureFlow;