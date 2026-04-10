'use client';

import { motion } from 'framer-motion';
import { Cloud, Server, Users, Shield } from 'lucide-react';

const deployments = [
  {
    icon: Cloud,
    title: 'Cloud SaaS',
    subtitle: 'For Individuals & Small Teams',
    features: [
      'Managed infrastructure',
      'Automatic updates',
      'Pay-as-you-go pricing',
      'Global CDN acceleration'
    ],
    cta: 'Start Free Trial'
  },
  {
    icon: Server,
    title: 'On-Premise / VPC',
    subtitle: 'For Enterprise Core Teams',
    features: [
      'Single Rust binary deployment',
      'Air-gapped environments',
      'Full data sovereignty',
      'Custom compliance rules'
    ],
    cta: 'Contact Sales',
    highlight: true
  }
];

const EnterpriseDeployment = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent"
        >
          Enterprise Deployment Options
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {deployments.map((deployment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`glass-card rounded-lg p-8 ${deployment.highlight ? 'neon-border glow-cyan' : ''}`}
            >
              <div className="flex items-center gap-4 mb-6">
                <deployment.icon className="w-12 h-12 text-cyan-400" />
                <div>
                  <h3 className="text-2xl font-semibold">{deployment.title}</h3>
                  <p className="text-gray-400">{deployment.subtitle}</p>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {deployment.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-lime-400 rounded-full"></div>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className="w-full py-3 px-6 bg-gradient-to-r from-cyan-500 to-lime-500 rounded-lg font-semibold hover:from-cyan-600 hover:to-lime-600 transition-all duration-300">
                {deployment.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnterpriseDeployment;