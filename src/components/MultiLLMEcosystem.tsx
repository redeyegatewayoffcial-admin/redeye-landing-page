'use client';

import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';

const llms = [
  'OpenAI GPT-4',
  'OpenAI GPT-3.5',
  'Anthropic Claude',
  'Google Gemini',
  'Meta Llama',
  'Mistral',
  'Cohere',
  'Hugging Face'
];

const MultiLLMEcosystem = () => {
  return (
    <section className="py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent"
        >
          Unified API for All Major LLMs
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="flex items-center gap-4 mb-8">
            <Bot className="w-8 h-8 text-cyan-400" />
            <span className="text-xl font-semibold">One API, Infinite Possibilities</span>
          </div>

          <div className="glass-card rounded-lg p-8 overflow-hidden">
            <motion.div
              className="flex gap-8 whitespace-nowrap"
              animate={{
                x: [0, -100 * llms.length]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 20,
                  ease: "linear",
                },
              }}
            >
              {[...llms, ...llms].map((llm, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-lime-500/10 rounded-lg border border-cyan-500/20 min-w-max"
                >
                  <Bot className="w-5 h-5 text-cyan-400" />
                  <span className="font-semibold text-lg">{llm}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <p className="text-center text-gray-400 mt-8 max-w-2xl mx-auto">
            RedEye provides a single, secure API endpoint that seamlessly routes to any supported LLM provider,
            ensuring consistent security and compliance across all your AI interactions.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default MultiLLMEcosystem;