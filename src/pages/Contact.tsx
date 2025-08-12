import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';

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

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<LeadValues>({
    resolver: zodResolver(LeadSchema),
  });

  const onSubmit = async (values: LeadValues) => {
    console.log('Lead submit (stub until Supabase connected):', values);
    alert('Thanks! We\'ll get back to you shortly.');
    reset();
  };

  return (
    <>
      <Helmet>
        <title>PRAI Tech — Contact</title>
        <meta name="description" content="Book a consult. Tell us about your project and KPIs." />
        <link rel="canonical" href={canonical} />
      </Helmet>
      <Navigation />
      <main className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">Contact</h1>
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
