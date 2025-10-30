declare module 'react-card-flip' {
  import { ReactNode, CSSProperties } from 'react';

  interface ExtendedCSSProperties extends CSSProperties {
    WebkitBackfaceVisibility?: 'visible' | 'hidden';
    backfaceVisibility?: 'visible' | 'hidden';
  }

  export interface ReactCardFlipProps {
    isFlipped: boolean;
    flipDirection?: 'horizontal' | 'vertical';
    flipSpeedBackToFront?: number;
    flipSpeedFrontToBack?: number;
    infinite?: boolean;
    children: [ReactNode, ReactNode];
    containerStyle?: ExtendedCSSProperties;
    containerClassName?: string;
    cardStyles?: {
      front?: ExtendedCSSProperties;
      back?: ExtendedCSSProperties;
    };
    cardZIndex?: string;
  }

  const ReactCardFlip: React.FC<ReactCardFlipProps>;
  export default ReactCardFlip;
}

