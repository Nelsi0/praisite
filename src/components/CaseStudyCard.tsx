import React from 'react';

interface CaseStudyCardProps {
  title: string;
  subtitle: string;
  kpi: string;
  slug?: string;
  reveal?: string;
  revealDelay?: number;
}

const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ 
  title, 
  subtitle, 
  kpi, 
  slug,
  revealDelay = 0 
}) => {
  return (
    <div>
      {/* Компонент карточки кейса будет реализован здесь */}
      <h3>{title}</h3>
      <p>{subtitle}</p>
      <p>{kpi}</p>
    </div>
  );
};

export default CaseStudyCard;
