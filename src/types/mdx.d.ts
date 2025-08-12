declare module '*.mdx' {
  import type { ComponentType } from 'react';
  const MDXComponent: ComponentType<any>;
  export const meta: Record<string, any>;
  export default MDXComponent;
}
