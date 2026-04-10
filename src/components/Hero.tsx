'use client';

import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent"
        >
          The Most Secure AI Gateway.
          <br />
          Built in Rust.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          Zero GC pauses, strict DPDP/GDPR fail-closed geo-routing, Two-Tier PII scanning.
          Single Binary VPC Deployment with native Hot-Swap and Loop Detection.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass-card rounded-lg p-6 max-w-2xl mx-auto"
        >
          <div className="flex items-center gap-2 mb-4">
            <Terminal className="w-5 h-5 text-cyan-400" />
            <span className="text-sm text-gray-400">One-Line Switch</span>
          </div>
          <pre className="text-left font-mono text-sm bg-black/50 p-4 rounded border border-gray-700 overflow-x-auto">
            <code className="text-green-400">
{`import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'your-api-key',
  baseURL: 'https://api.redeye.ai/v1'  // ← Switch here
});

const response = await client.chat.completions.create({
  model: 'gpt-4',
  messages: [{ role: 'user', content: 'Hello, RedEye!' }]
});`}
            </code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;