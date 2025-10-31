import React, { useMemo, useRef } from 'react';
import { Button } from '@/components/ui/button';

const CheckIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 6 9 17l-5-5"></path>
  </svg>
);

const CopyIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
  </svg>
);

const getText = (node: Node): string => (node.textContent || '').trim();

const CodeBlock: React.FC<React.ComponentProps<'pre'>> = ({ children, ...props }) => {
  const preRef = useRef<HTMLPreElement | null>(null);
  const [copied, setCopied] = React.useState(false);

  const codeText = useMemo(() => {
    if (!children) return '';
    if (typeof children === 'string') return children;
    // MDX typically renders <pre><code>...</code></pre>
    try {
      const container = document.createElement('div');
      // Render children to string is not trivial; fallback to reading later from ref
      return '';
    } catch {
      return '';
    }
  }, [children]);

  const handleCopy = async () => {
    const text = codeText || getText(preRef.current || document.createElement('pre'));
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative my-6 rounded-2xl border border-lime/10 bg-midnight/60 shadow-card">
      <pre ref={preRef} className="overflow-x-auto p-4 text-sm leading-relaxed" {...props}>
        {children}
      </pre>
      <div className="absolute right-3 top-3">
        <Button size="sm" variant="outline" onClick={handleCopy} className="h-8 px-2">
          {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
        </Button>
      </div>
    </div>
  );
};

export default CodeBlock;
