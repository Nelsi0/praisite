import React from 'react';
import { Atom } from 'lucide-react';
import AuroraCard from './AuroraCard';

// Пример использования компонента AuroraCard
const AuroraCardExample: React.FC = () => {
  return (
    <div className="p-8">
      <AuroraCard
        title="Quantum Analytics"
        description="Unlock unprecedented insights with our proprietary quantum algorithms. Process complex data structures and identify hidden patterns with exponentially faster speeds, enabling real-time decision-making for your most critical business challenges. Our advanced platform turns raw data into actionable intelligence."
        icon={<Atom className="w-6 h-6" />}
        badgeText="+24% Growth"
      />
    </div>
  );
};

export default AuroraCardExample;

