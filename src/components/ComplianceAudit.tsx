'use client';

import { motion } from 'framer-motion';
import { FileText, Lock, MapPin } from 'lucide-react';

const ComplianceAudit = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent"
        >
          DPDP Act Compliance & Audit
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card rounded-lg p-6 md:col-span-2"
          >
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-semibold">Immutable Audit Logs</h3>
            </div>
            <div className="bg-black/50 rounded-lg p-4 font-mono text-sm overflow-x-auto">
              <div className="text-green-400">
{`2024-04-10 14:23:15 | REQUEST | user_id: abc123 | region: IN-MH | action: pii_scan_passed
2024-04-10 14:23:16 | CACHE_HIT | model: gpt-4 | region: IN-MH | tokens_saved: 150
2024-04-10 14:23:17 | ROUTE | target: anthropic-claude | region: IN-MH | reason: geo_compliance
2024-04-10 14:23:18 | RESPONSE | status: 200 | region: IN-MH | data_residency: maintained
2024-04-10 14:23:19 | AUDIT | checksum: a1b2c3d4 | immutable: true | dpdp_compliant: yes`}
              </div>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              All logs stored in ClickHouse backend with cryptographic integrity verification.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-lime-400" />
              <h3 className="text-lg font-semibold">Data Sovereignty</h3>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              100% data residency in India. No cross-border data transfers without explicit consent.
            </p>
            <div className="flex items-center gap-2 text-cyan-400">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-mono">IN Region Only</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card rounded-lg p-6"
          >
            <h3 className="text-lg font-semibold mb-4">PII Scanning Tiers</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Tier 1: Fast Scan</span>
                <span className="text-cyan-400 text-xs">Aho-Corasick</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Tier 2: Deep Scan</span>
                <span className="text-lime-400 text-xs">Presidio</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card rounded-lg p-6 md:col-span-2"
          >
            <h3 className="text-lg font-semibold mb-4">Fail-Closed Geo-Routing</h3>
            <p className="text-gray-300 text-sm">
              If any request attempts to route outside Indian jurisdiction, RedEye automatically blocks the request and logs the violation for compliance review.
            </p>
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <span className="text-red-400 text-sm font-mono">BLOCKED: Geo-routing violation detected</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ComplianceAudit;