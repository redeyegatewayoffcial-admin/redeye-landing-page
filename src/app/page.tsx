import Hero from '@/components/Hero';
import ArchitectureFlow from '@/components/ArchitectureFlow';
import HotSwap from '@/components/HotSwap';
import EnterpriseDeployment from '@/components/EnterpriseDeployment';
import ComplianceAudit from '@/components/ComplianceAudit';
import MultiLLMEcosystem from '@/components/MultiLLMEcosystem';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Hero />
      <ArchitectureFlow />
      <HotSwap />
      <EnterpriseDeployment />
      <ComplianceAudit />
      <MultiLLMEcosystem />
    </div>
  );
}
