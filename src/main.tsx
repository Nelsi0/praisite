import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// ============================================
// ERROR SUPPRESSION - MUST RUN FIRST
// ============================================
// Use window.onerror for EARLIEST possible error interception
window.onerror = function(message, source, lineno, colno, error) {
  const msg = String(message || '').toLowerCase();
  const src = String(source || '').toLowerCase();
  const errStr = (error?.toString() || '').toLowerCase();
  
  // Suppress WebSocket/Supabase errors
  if (
    msg.includes('websocket') ||
    msg.includes('supabase') ||
    msg.includes('realtime') ||
    src.includes('supabase') ||
    src.includes('realtime') ||
    errStr.includes('websocket') ||
    errStr.includes('supabase') ||
    errStr.includes('realtime')
  ) {
    return true; // Prevent default error handling
  }
  return false; // Let other errors through
};

// Override console methods IMMEDIATELY to catch all errors before they're logged
const originalError = console.error;
const originalWarn = console.warn;
const originalLog = console.log;
const originalInfo = console.info;

const shouldSuppress = (args: any[]): boolean => {
  const message = args.map(arg => 
    typeof arg === 'string' ? arg : 
    arg?.toString?.() || 
    JSON.stringify(arg)
  ).join(' ').toLowerCase();
  
  // Suppress React DevTools message
  if (message.includes('download the react devtools') || 
      message.includes('reactjs.org/link/react-devtools')) {
    return true;
  }
  
  // Suppress Supabase WebSocket errors - catch various formats
  // Check for "' failed" pattern (common in browser error messages)
  const hasFailedPattern = message.includes("' failed") || message.includes("'failed") || message.includes(" failed:");
  
  // Check if message starts with "WebSocket" (browser error format)
  const isWebSocketError = message.trim().startsWith('websocket') || 
                          message.trim().startsWith('wss://');
  
  // Check if any argument is a WebSocket-related error
  const hasWebSocketArg = args.some(arg => {
    if (!arg) return false;
    const str = String(arg);
    return (str.includes('WebSocket') || str.includes('websocket') || str.includes('wss://')) &&
           (str.includes('failed') || str.includes('supabase') || str.includes('realtime'));
  });
  
  if (
    // Catch browser error format: "WebSocket connection to '...' failed:"
    (hasFailedPattern && isWebSocketError) ||
    // Catch any WebSocket error messages
    message.includes('websocket connection') ||
    message.includes('websocket connection to') ||
    message.includes("websocket connection to '") ||
    (isWebSocketError && (message.includes('supabase') || message.includes('realtime'))) ||
    (message.includes('websocket') && (message.includes('supabase') || message.includes('realtime'))) ||
    (message.includes('wss://') && (message.includes('supabase') || message.includes('realtime'))) ||
    (message.includes('failed:') && isWebSocketError) ||
    hasWebSocketArg ||
    // Check if message contains URL pattern
    args.some(arg => {
      const str = String(arg || '');
      return str.includes('wss://') && (str.includes('supabase') || str.includes('realtime'));
    })
  ) {
    return true;
  }
  
  return false;
};

// Override console methods BEFORE anything else can log
console.error = (...args: any[]) => {
  if (shouldSuppress(args)) {
    return;
  }
  originalError.apply(console, args);
};

console.warn = (...args: any[]) => {
  if (shouldSuppress(args)) {
    return;
  }
  originalWarn.apply(console, args);
};

console.log = (...args: any[]) => {
  if (shouldSuppress(args)) {
    return;
  }
  originalLog.apply(console, args);
};

console.info = (...args: any[]) => {
  if (shouldSuppress(args)) {
    return;
  }
  originalInfo.apply(console, args);
};

// Catch and suppress Supabase WebSocket errors BEFORE they reach console
// This must run first to intercept errors early
window.addEventListener('error', (event) => {
  const message = (event.message || '').toLowerCase();
  const source = ((event as any).filename || '').toLowerCase();
  const errorString = (event.error?.toString() || '').toLowerCase();
  
  // Suppress Supabase/WebSocket related errors
  if (
    message.includes('websocket') ||
    message.includes('websocket connection') ||
    message.includes('supabase') ||
    message.includes('realtime') ||
    source.includes('supabase') ||
    source.includes('realtime') ||
    errorString.includes('websocket') ||
    errorString.includes('supabase') ||
    errorString.includes('realtime') ||
    event.target?.toString().includes('WebSocket') ||
    event.target?.constructor?.name === 'WebSocket'
  ) {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    return false;
  }
}, true);

window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason?.toString().toLowerCase() || '';
  const message = (event.reason as any)?.message?.toLowerCase() || '';
  
  // Suppress Supabase/WebSocket related promise rejections
  if (
    reason.includes('websocket') ||
    reason.includes('supabase') ||
    reason.includes('realtime') ||
    message.includes('websocket') ||
    message.includes('supabase') ||
    message.includes('realtime')
  ) {
    event.preventDefault();
    return false;
  }
});

// Override WebSocket to suppress errors silently
const OriginalWebSocket = window.WebSocket;
window.WebSocket = class extends OriginalWebSocket {
  private supabaseUrl: string;
  
  constructor(url: string | URL, protocols?: string | string[]) {
    const urlString = typeof url === 'string' ? url : url.toString();
    const isSupabase = urlString.includes('supabase') || urlString.includes('realtime');
    
    super(url, protocols);
    
    this.supabaseUrl = urlString;
    
    // Suppress error events for Supabase WebSocket connections BEFORE they can be logged
    if (isSupabase) {
      // Override onerror to prevent errors from being logged
      Object.defineProperty(this, 'onerror', {
        get: () => null,
        set: () => {},
        configurable: true
      });
      
      // Add error listener that stops propagation immediately - must use capture phase
      this.addEventListener('error', (event) => {
        event.stopImmediatePropagation();
        event.preventDefault();
        event.stopPropagation();
        return false;
      }, true);
      
      // Add error listener in bubble phase as well
      this.addEventListener('error', (event) => {
        event.stopImmediatePropagation();
        event.preventDefault();
        event.stopPropagation();
        return false;
      }, false);
      
      // Also override close events to prevent error logging
      this.addEventListener('close', (event) => {
        if (event.code !== 1000) { // 1000 is normal closure
          event.stopImmediatePropagation();
          event.preventDefault();
          event.stopPropagation();
        }
      }, true);
      
      // Suppress any console logging from WebSocket
      try {
        const originalAddEventListener = this.addEventListener;
        this.addEventListener = function(type: string, listener: any, options?: any) {
          if (type === 'error') {
            const wrappedListener = (e: Event) => {
              e.stopImmediatePropagation();
              e.preventDefault();
              e.stopPropagation();
              return false;
            };
            return originalAddEventListener.call(this, type, wrappedListener, options);
          }
          return originalAddEventListener.call(this, type, listener, options);
        };
      } catch (e) {
        // Ignore if override fails
      }
    }
  }
} as any;

// Block console in production to hide errors and sensitive information
if (import.meta.env.PROD) {
  // Override console methods - use already overridden methods from above
  const noop = () => {};
  // Save original methods that were overridden above
  const prodOriginalError = originalError;
  const prodOriginalWarn = originalWarn;
  
  const shouldSuppressProd = (args: any[]): boolean => {
    // Use the same suppression logic
    return shouldSuppress(args);
  };
  
  // Re-override for production, but use the already filtered methods
  console.error = (...args: any[]) => {
    if (shouldSuppressProd(args)) {
      return;
    }
    prodOriginalError.apply(console, args);
  };
  
  console.warn = (...args: any[]) => {
    if (shouldSuppressProd(args)) {
      return;
    }
    prodOriginalWarn.apply(console, args);
  };
  
  console.log = noop;
  console.debug = noop;
  console.info = noop;
  console.trace = noop;
  console.table = noop;
  console.group = noop;
  console.groupEnd = noop;
  console.time = noop;
  console.timeEnd = noop;
  
  // Prevent opening DevTools - block all common shortcuts
  document.addEventListener('keydown', (e) => {
    // Block F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U, Ctrl+Shift+C
    if (
      e.key === 'F12' ||
      (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
      (e.ctrlKey && e.key === 'U')
    ) {
      e.preventDefault();
      return false;
    }
  });
  
  // Block right-click context menu
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    return false;
  });
} else {
  // Console methods already overridden above for dev mode
}

createRoot(document.getElementById("root")!).render(<App />);
