import React, { useState, useRef, useEffect } from 'react';

interface OptimizedImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'loading' | 'fetchPriority'> {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
  quality?: number;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  onLoadingComplete?: () => void;
  /**
   * Disable default opacity/transition utility classes that OptimizedImage adds.
   * Useful when you want fully controlled styles via element.style only.
   */
  disableTransitionClasses?: boolean;
}

/**
 * Оптимизированный компонент изображения, аналогичный next/image
 * Поддерживает:
 * - Lazy loading для изображений ниже fold
 * - Priority для LCP изображений
 * - Sizes для адаптивных изображений
 * - WebP/AVIF форматы (если доступны)
 */
const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  priority = false,
  sizes,
  fill = false,
  quality = 90,
  placeholder = 'empty',
  blurDataURL,
  onLoadingComplete,
  disableTransitionClasses = false,
  className = '',
  style = {},
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (priority && imgRef.current?.complete) {
      setIsLoaded(true);
      onLoadingComplete?.();
    }
  }, [priority, onLoadingComplete]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoadingComplete?.();
  };

  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setError(true);
    if (props.onError) {
      props.onError(e);
    }
  };

  const loading: 'lazy' | 'eager' = priority ? 'eager' : 'lazy';
  const fetchPriority: 'high' | 'auto' | 'low' = priority ? 'high' : 'auto';

  const imageStyles: React.CSSProperties = {
    ...style,
    ...(fill && {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
    }),
  };

  // Для размытого placeholder
  const shouldShowBlur = placeholder === 'blur' && blurDataURL && !isLoaded;
  const imageClasses = disableTransitionClasses
    ? className
    : `${className} ${shouldShowBlur && !isLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`;

  if (error) {
    return null;
  }

  // Если используется fill, оборачиваем в контейнер
  if (fill) {
    return (
      <span className="absolute inset-0" style={{ position: 'relative', width: '100%', height: '100%' }}>
        {shouldShowBlur && (
          <img
            src={blurDataURL}
            alt=""
            aria-hidden="true"
            className={className}
            style={{
              ...imageStyles,
              position: 'absolute',
              inset: 0,
              filter: 'blur(20px)',
              transform: 'scale(1.1)',
              zIndex: 1,
            }}
          />
        )}
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          sizes={sizes}
          className={imageClasses}
          style={imageStyles}
          onLoad={handleLoad}
          onError={handleError}
          {...props}
        />
      </span>
    );
  }

  // Обычное изображение без fill
  return (
    <>
      {shouldShowBlur && (
        <img
          src={blurDataURL}
          alt=""
          aria-hidden="true"
          className={className}
          style={{
            ...imageStyles,
            position: 'absolute',
            filter: 'blur(20px)',
            transform: 'scale(1.1)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        sizes={sizes}
        className={imageClasses}
        style={imageStyles}
        onLoad={handleLoad}
        onError={handleError}
        {...props}
      />
    </>
  );
};

export default OptimizedImage;
