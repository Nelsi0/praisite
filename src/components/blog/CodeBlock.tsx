import React, { useMemo, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Check, Copy } from 'lucide-react';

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
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        </Button>
      </div>
    </div>
  );
};

export default CodeBlock;
