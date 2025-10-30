import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';

const Newsletter = () => {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setStatus('error');
      setMessage(t('newsletter.error.invalid'));
      return;
    }

    setStatus('loading');

    try {
      // TODO: Integrate with your newsletter service (Mailchimp, ConvertKit, etc.)
      // For now, we'll simulate an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate success
      setStatus('success');
      setMessage(t('newsletter.success'));
      setEmail('');
      
      // Reset after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    } catch (error) {
      setStatus('error');
      setMessage(t('newsletter.error.general'));
      
      // Reset after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    }
  };

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-display-3 mb-4 text-white">
            {t('newsletter.title')}
          </h2>
          
          <p className="text-slate text-lg mb-8 leading-relaxed">
            {t('newsletter.subtitle')}
          </p>

          <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <Input
                type="email"
                placeholder={t('newsletter.placeholder')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'loading'}
                className="flex-1 h-12 px-4 bg-midnight border-lime/20 text-white placeholder:text-slate/50 focus:border-lime focus:ring-lime"
                aria-label={t('newsletter.placeholder')}
              />
              
              <Button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="h-12 px-8 bg-lime text-midnight hover:bg-lime/90 font-semibold transition-all"
              >
                {status === 'loading' ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-midnight/30 border-t-midnight rounded-full animate-spin"></div>
                    {t('newsletter.subscribing')}
                  </span>
                ) : status === 'success' ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    {t('newsletter.subscribed')}
                  </span>
                ) : (
                  t('newsletter.subscribe')
                )}
              </Button>
            </div>

            {/* Status messages */}
            {message && (
              <div
                className={`flex items-center gap-2 p-3 rounded-lg text-sm ${
                  status === 'success'
                    ? 'bg-lime/10 text-lime border border-lime/20'
                    : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}
                role="alert"
              >
                {status === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                )}
                <span>{message}</span>
              </div>
            )}

            <p className="text-slate/60 text-xs text-center mt-4">
              {t('newsletter.privacy')}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

