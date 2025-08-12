import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/sonner';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';

const LeadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  phone: z.string().optional(),
  message: z.string().min(10),
});

type LeadValues = z.infer<typeof LeadSchema>;

const Contact: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<LeadValues>({
    resolver: zodResolver(LeadSchema),
  });

  const onSubmit = async (values: LeadValues) => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const payload = {
        name: values.name,
        email: values.email,
        company: values.company ?? null,
        phone: values.phone ?? null,
        message: values.message,
        source: 'website_contact',
        utm_source: searchParams.get('utm_source'),
        utm_medium: searchParams.get('utm_medium'),
        utm_campaign: searchParams.get('utm_campaign'),
        utm_term: searchParams.get('utm_term'),
        utm_content: searchParams.get('utm_content'),
      } as const;

      const { error } = await supabase.from('crm_leads').insert([payload]);
      if (error) throw error;

      toast.success("Thanks! We'll get back to you shortly.");
      reset();
    } catch (err) {
      console.error('Lead submit error:', err);
      toast.error('Submission failed. Please try again.');
    }
  };

  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('contact.title')}`}</title>
        <meta name="description" content="Book a consult. Tell us about your project and KPIs." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('contact.title')}`} />
        <meta property="og:description" content="Book a consult. Tell us about your project and KPIs." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://prai.tech/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('contact.title')}`} />
        <meta name="twitter:description" content="Book a consult. Tell us about your project and KPIs." />
        <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">{t('contact.title')}</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-6 max-w-3xl">
          <div>
            <label className="block text-sm text-slate mb-2">Name</label>
            <input className="w-full rounded-2xl bg-midnight border border-lime/20 px-4 py-3" {...register('name')} />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm text-slate mb-2">Email</label>
            <input className="w-full rounded-2xl bg-midnight border border-lime/20 px-4 py-3" {...register('email')} />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm text-slate mb-2">Company</label>
            <input className="w-full rounded-2xl bg-midnight border border-lime/20 px-4 py-3" {...register('company')} />
          </div>
          <div>
            <label className="block text-sm text-slate mb-2">Phone</label>
            <input className="w-full rounded-2xl bg-midnight border border-lime/20 px-4 py-3" {...register('phone')} />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm text-slate mb-2">Message</label>
            <textarea rows={6} className="w-full rounded-2xl bg-midnight border border-lime/20 px-4 py-3" {...register('message')} />
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
          </div>
          <div className="md:col-span-2">
            <Button type="submit" disabled={isSubmitting}>Send</Button>
          </div>
        </form>
      </main>
    </>
  );
};

export default Contact;
