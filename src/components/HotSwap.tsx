'use client';

import { motion } from 'framer-motion';
import { Zap, AlertTriangle, CheckCircle } from 'lucide-react';

const HotSwap = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent"
        >
          Circuit Breaker Loop Detection
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-card rounded-lg p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-8 h-8 text-red-400" />
              <h3 className="text-2xl font-semibold">Failing Node</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="font-mono">OpenAI API</span>
                <span className="text-red-400 text-sm">503 Service Unavailable</span>
              </div>
              <p className="text-gray-300">
                When a provider node fails, RedEye's circuit breaker instantly detects the loop and prevents further requests.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card rounded-lg p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Zap className="w-8 h-8 text-lime-400" />
              <h3 className="text-2xl font-semibold">Automatic Fallback</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-lime-500/10 border border-lime-500/20 rounded-lg">
                <CheckCircle className="w-5 h-5 text-lime-400" />
                <span className="font-mono">Anthropic Claude</span>
                <span className="text-lime-400 text-sm">200 OK</span>
              </div>
              <p className="text-gray-300">
                Seamless hot-swap to healthy nodes ensures zero downtime and maintains service continuity.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-4 glass-card rounded-full px-6 py-3">
            <Zap className="w-5 h-5 text-cyan-400" />
            <span className="text-lg font-semibold">Hot-Swap in &lt;100ms</span>
            <Zap className="w-5 h-5 text-lime-400" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HotSwap;