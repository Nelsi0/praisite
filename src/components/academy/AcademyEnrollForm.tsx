import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/i18n/i18n";
import { toast } from "@/hooks/use-toast";

const emptyToUndefined = (schema: z.ZodTypeAny) =>
  z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), schema);

const enrollmentSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().or(z.literal("")),
  experience_level: emptyToUndefined(z.enum(["beginner", "intermediate", "advanced"])).optional(),
  background: emptyToUndefined(z.string().min(10)).optional(),
  goals: emptyToUndefined(z.string().min(10)).optional(),
  availability: emptyToUndefined(z.enum(["weekdays", "evenings", "weekends"])).optional(),
  quiz: z.string().optional(),
  consent: z.boolean().refine((v) => v === true, { message: "Required" }),
  website: z.string().optional(), // honeypot
});

type EnrollmentValues = z.infer<typeof enrollmentSchema>;

interface AcademyEnrollFormProps {
  course: string;
  onSuccess?: () => void;
}

const AcademyEnrollForm: React.FC<AcademyEnrollFormProps> = ({ course, onSuccess }) => {
  const { t, lang } = useI18n();
  const [step, setStep] = useState(0);

  const form = useForm<EnrollmentValues>({
    resolver: zodResolver(enrollmentSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      experience_level: undefined,
      background: undefined,
      goals: undefined,
      availability: undefined,
      quiz: "",
      consent: false,
      website: "",
    },
    mode: "onSubmit",
  });

  const steps = useMemo(() => [
    t("academy.enroll.steps.about"),
    t("academy.enroll.steps.background"),
    t("academy.enroll.steps.goals"),
    t("academy.enroll.steps.review"),
  ], [t]);

  const next = async () => {
    try {
      if (step === 0) {
        const valid = await form.trigger(["name", "email", "consent"], { shouldFocus: true });
        if (!valid) return;
      }
      setStep((s) => Math.min(s + 1, steps.length - 1));
    } catch (err) {
      console.error("Validation error:", err);
    }
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (values: EnrollmentValues) => {
    // Honeypot
    if (values.website && values.website.length > 0) {
      onSuccess?.();
      return;
    }

    const { error } = await (supabase as any).from("academy_enrollments").insert([
      {
        course,
        name: values.name,
        email: values.email,
        phone: values.phone || null,
        experience_level: values.experience_level || null,
        background: values.background || null,
        goals: values.goals || null,
        availability: values.availability || null,
        quiz: values.quiz || null,
        lang,
        consent: values.consent,
        source_path: window.location.pathname,
      },
    ]);

    if (error) {
      toast({ description: t("academy.enroll.toast.error") });
      return;
    }

    toast({ description: t("academy.enroll.toast.success") });
    onSuccess?.();
  };

  return (
    <div>
      <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${i <= step ? "bg-primary" : "bg-muted"}`} />
            <span>{label}</span>
            {i < steps.length - 1 && <span className="opacity-50">/</span>}
          </div>
        ))}
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {step === 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("academy.enroll.labels.name")}</FormLabel>
                    <FormControl>
                      <Input placeholder="Jane Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("academy.enroll.labels.email")}</FormLabel>
                    <FormControl>
                      <Input placeholder="jane@example.com" type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>{t("academy.enroll.labels.phone")}</FormLabel>
                    <FormControl>
                      <Input placeholder="+1 555 000 0000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Consent */}
              <FormField
                control={form.control}
                name="consent"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                      <div className="flex items-center gap-3">
                        <input
                          id="consent"
                          type="checkbox"
                          className="h-4 w-4"
                          checked={field.value}
                          onChange={(e) => field.onChange((e.target as HTMLInputElement).checked)}
                          name={field.name}
                          ref={field.ref}
                        />
                        <label htmlFor="consent" className="text-sm">{t("academy.enroll.labels.consent")}</label>
                      </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Honeypot */}
              <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden name="website" onChange={(e) => form.setValue("website", e.target.value)} />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="experience_level"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("academy.enroll.labels.experience")}</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={(field.value as string | undefined)}
                        className="grid grid-cols-1 md:grid-cols-3 gap-3"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="beginner" id="exp-beg" />
                          <label htmlFor="exp-beg" className="text-sm">
                            {t("academy.enroll.labels.experience.options.beginner")}
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="intermediate" id="exp-int" />
                          <label htmlFor="exp-int" className="text-sm">
                            {t("academy.enroll.labels.experience.options.intermediate")}
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="advanced" id="exp-adv" />
                          <label htmlFor="exp-adv" className="text-sm">
                            {t("academy.enroll.labels.experience.options.advanced")}
                          </label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="background"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("academy.enroll.labels.background")}</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={4}
                        placeholder={t("academy.enroll.placeholders.background")}
                        value={(field.value as string) ?? ""}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        name={field.name}
                        ref={field.ref}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="quiz"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("academy.enroll.labels.quiz")}</FormLabel>
                    <FormControl>
                      <Input placeholder="Project-based / Hands-on / Lecture" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="goals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("academy.enroll.labels.goals")}</FormLabel>
                    <FormControl>
                      <Textarea rows={4} placeholder={t("academy.enroll.placeholders.goals")} value={(field.value as string) ?? ""} onChange={field.onChange} onBlur={field.onBlur} name={field.name} ref={field.ref} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="availability"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("academy.enroll.labels.availability")}</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={(field.value as string | undefined)}
                        className="grid grid-cols-1 md:grid-cols-3 gap-3"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="weekdays" id="avl-wd" />
                          <label htmlFor="avl-wd" className="text-sm">
                            {t("academy.enroll.labels.availability.options.weekdays")}
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="evenings" id="avl-eve" />
                          <label htmlFor="avl-eve" className="text-sm">
                            {t("academy.enroll.labels.availability.options.evenings")}
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="weekends" id="avl-wk" />
                          <label htmlFor="avl-wk" className="text-sm">
                            {t("academy.enroll.labels.availability.options.weekends")}
                          </label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-2 text-sm text-muted-foreground">
              <div><strong>Course:</strong> {course || "—"}</div>
              <div><strong>{t("academy.enroll.labels.name")}:</strong> {String(form.getValues("name") ?? "—")}</div>
              <div><strong>{t("academy.enroll.labels.email")}:</strong> {String(form.getValues("email") ?? "—")}</div>
              <div><strong>{t("academy.enroll.labels.phone")}:</strong> {String(form.getValues("phone") ?? "—")}</div>
              <div><strong>{t("academy.enroll.labels.experience")}:</strong> {String(form.getValues("experience_level") ?? "—")}</div>
              <div><strong>{t("academy.enroll.labels.background")}:</strong> {String(form.getValues("background") ?? "—")}</div>
              <div><strong>{t("academy.enroll.labels.goals")}:</strong> {String(form.getValues("goals") ?? "—")}</div>
              <div><strong>{t("academy.enroll.labels.availability")}:</strong> {String(form.getValues("availability") ?? "—")}</div>
              <div><strong>{t("academy.enroll.labels.quiz")}:</strong> {String(form.getValues("quiz") ?? "—")}</div>
            </div>
          )}

          <div className="flex justify-between pt-2">
            <Button type="button" variant="ghost" onClick={back} disabled={step === 0}>
              {t("academy.enroll.cta.back")}
            </Button>
            {step < steps.length - 1 ? (
              <Button type="button" onClick={next}>
                {t("academy.enroll.cta.next")}
              </Button>
            ) : (
              <Button type="submit">
                {t("academy.enroll.cta.submit")}
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
};

export default AcademyEnrollForm;
