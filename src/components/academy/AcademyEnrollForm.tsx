import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/i18n/i18n";
import { toast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "motion/react";
import { Check, Edit2 } from "lucide-react";

const emptyToUndefined = (schema: z.ZodTypeAny) =>
  z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), schema);

interface AcademyEnrollFormProps {
  course: string;
  onSuccess?: () => void;
}

const AcademyEnrollForm: React.FC<AcademyEnrollFormProps> = ({ course, onSuccess }) => {
  const { t, lang } = useI18n();
  const [step, setStep] = useState(0);

  const enrollmentSchema = useMemo(() => z.object({
    name: z.string().min(2, { message: t("academy.enroll.validation.name.min") }),
    email: z.string().email({ message: t("academy.enroll.validation.email.invalid") }),
    phone: z.string().optional().or(z.literal("")),
    experience_level: emptyToUndefined(z.enum(["beginner", "intermediate", "advanced"])).optional(),
    background: emptyToUndefined(z.string()).optional(),
    quiz: z.string().optional(),
    goals: emptyToUndefined(z.string()).optional(),
    availability: emptyToUndefined(z.enum(["weekdays", "evenings", "weekends"])).optional(),
    consent: z.boolean().optional(), // contact consent (validated on final step)
    confirm: z.boolean().optional(), // data accuracy confirmation (validated on final step)
    website: z.string().optional(), // honeypot
  }), [t]);

  const resolver = useMemo(() => zodResolver(enrollmentSchema), [enrollmentSchema]);

  type EnrollmentValues = z.infer<typeof enrollmentSchema>;

  const form = useForm<EnrollmentValues>({
    resolver,
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      experience_level: undefined,
      background: undefined,
      quiz: "",
      goals: undefined,
      availability: undefined,
      consent: false,
      confirm: false,
      website: "",
    },
    mode: "onChange",
    reValidateMode: "onChange",
  });

  // Keep submit button state in sync with checkboxes
  const consentChecked = form.watch("consent");
  const confirmChecked = form.watch("confirm");

  // Ensure checkboxes are not shown as errors when first entering Review step
  useEffect(() => {
    if (step === 4) {
      form.clearErrors(["consent", "confirm"] as any);
    }
  }, [step]);

  // Step labels (i18n)
  const steps = useMemo(() => [
    t("academy.enroll.steps.experience"),
    t("academy.enroll.steps.backgroundDetails"),
    t("academy.enroll.steps.goals"),
    t("academy.enroll.steps.contact"),
    t("academy.enroll.steps.review"),
  ], [t]);

  const validateCurrentStep = async (): Promise<boolean> => {
    const values = form.getValues();
    if (step === 0) {
      if (!values.experience_level) {
        form.setError("experience_level" as any, { type: "manual", message: t("academy.enroll.validation.experience_level.required") });
        return false;
      }
      return true;
    }
    if (step === 1) {
      const stepSchema = z.object({
        background: z.string().min(1, { message: t("academy.enroll.validation.background.required") }),
        quiz: z.string().min(1, { message: t("academy.enroll.validation.quiz.required") }),
      });
      const result = stepSchema.safeParse({
        background: String(values.background ?? "").trim(),
        quiz: String(values.quiz ?? "").trim(),
      });
      if (!result.success) {
        const firstPath = (result.error.issues[0]?.path?.[0] as keyof typeof values | undefined);
        for (const issue of result.error.issues) {
          const path = issue.path[0] as keyof typeof values | undefined;
          if (path) form.setError(path as any, { type: "manual", message: issue.message });
        }
        if (firstPath) form.setFocus(firstPath as any);
        return false;
      }
      return true;
    }
    if (step === 2) {
      let valid = true;
      const stepSchema = z.object({
        goals: z.string().min(1, { message: t("academy.enroll.validation.goals.required") }),
      });
      const result = stepSchema.safeParse({
        goals: String(values.goals ?? "").trim(),
      });
      if (!result.success) {
        valid = false;
        const firstPath = (result.error.issues[0]?.path?.[0] as keyof typeof values | undefined);
        for (const issue of result.error.issues) {
          const path = issue.path[0] as keyof typeof values | undefined;
          if (path) form.setError(path as any, { type: "manual", message: issue.message });
        }
        if (firstPath) form.setFocus(firstPath as any);
      }
      if (!values.availability) {
        valid = false;
        form.setError("availability" as any, { type: "manual", message: t("academy.enroll.validation.availability.required") });
      }
      return valid;
    }
    if (step === 3) {
    const stepSchema = z.object({
      name: z.string().min(2, { message: t("academy.enroll.validation.name.min") }),
      email: z.string().email({ message: t("academy.enroll.validation.email.invalid") }),
      });
      const result = stepSchema.safeParse({ name: values.name, email: values.email });
    if (!result.success) {
      const firstPath = (result.error.issues[0]?.path?.[0] as keyof typeof values | undefined);
      for (const issue of result.error.issues) {
        const path = issue.path[0] as keyof typeof values | undefined;
          if (path) form.setError(path as any, { type: "manual", message: issue.message });
        }
        if (firstPath) form.setFocus(firstPath as any);
        return false;
      }
      return true;
    }
    if (step === 4) {
      if (!values.consent) {
        form.setError("consent" as any, { type: "manual", message: t("academy.enroll.validation.consent.required") });
        return false;
      }
      if (!values.confirm) {
        form.setError("confirm" as any, { type: "manual", message: t("academy.enroll.validation.confirm_data.required") });
      return false;
      }
      return true;
    }
    return true;
  };

  const next = async () => {
    try {
      const valid = await validateCurrentStep();
        if (!valid) return;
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
        quiz: values.quiz || null,
        goals: values.goals || null,
        availability: values.availability || null,
        lang,
        consent: Boolean(values.consent),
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
      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center gap-1.5 sm:gap-2">
            <div className={`h-2 w-2 rounded-full ${i <= step ? "bg-primary" : "bg-muted"}`} />
            <span className="whitespace-nowrap">{label}</span>
            {i < steps.length - 1 && <span className="opacity-50">/</span>}
          </div>
        ))}
      </div>

      <Form {...form}>
        <form onSubmit={async (e) => {
          e.preventDefault();
          if (step === steps.length - 1) {
            const valid = await validateCurrentStep();
            if (!valid) return;
            form.handleSubmit(onSubmit)(e);
          }
        }} className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
          {step === 0 && (
                <div className="space-y-4">
                  <div>
                    <h2 className="text-base font-medium">{t("academy.enroll.labels.background")}</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed tracking-[0.01em]">{t("academy.enroll.labels.quiz")}</p>
                  </div>
              <FormField
                control={form.control}
                    name="experience_level"
                    render={({ field }) => {
                      const selected = field.value as string | undefined;
                  const options = [
                        { value: "beginner", label: `1 - ${t("academy.enroll.labels.experience.options.beginner")}` },
                        { value: "intermediate", label: `2 - ${t("academy.enroll.labels.experience.options.intermediate")}` },
                        { value: "advanced", label: `3 - ${t("academy.enroll.labels.experience.options.advanced")}` },
                      ];
                      return (
                  <FormItem>
                          <FormLabel className="sr-only">Experience level</FormLabel>
                    <FormControl>
                            <div className="flex flex-wrap gap-2">
                              {options.map((opt) => (
                                <motion.button
                                  key={opt.value}
                                  type="button"
                                  onClick={() => { field.onChange(opt.value); form.clearErrors("experience_level"); }}
                                  layout
                                  initial={false}
                                  animate={{
                                    backgroundColor: selected === opt.value ? "#1e3a5f" : "rgba(39,39,42,0.5)",
                                  }}
                                  whileHover={{
                                    backgroundColor: selected === opt.value ? "#1e3a5f" : "rgba(39,39,42,0.8)",
                                  }}
                                  whileTap={{
                                    backgroundColor: selected === opt.value ? "#152943" : "rgba(39,39,42,0.9)",
                                  }}
                                  className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ring-1 ring-inset ${selected === opt.value ? "text-primary ring-[hsla(0,0%,100%,0.12)]" : "text-muted-foreground ring-[hsla(0,0%,100%,0.06)]"}`}
                                >
                                  <motion.div
                                    className="relative flex items-center"
                                    animate={{ paddingRight: selected === opt.value ? "1.5rem" : "0rem" }}
                                    transition={{ ease: [0.175, 0.885, 0.32, 1.275], duration: 0.25 }}
                                  >
                                    <span>{opt.label}</span>
                                    <AnimatePresence>
                                      {selected === opt.value && (
                                        <motion.span
                                          initial={{ scale: 0, opacity: 0 }}
                                          animate={{ scale: 1, opacity: 1 }}
                                          exit={{ scale: 0, opacity: 0 }}
                                          className="absolute right-0"
                                        >
                                          <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                                            <Check className="w-3 h-3 text-primary-foreground" strokeWidth={1.5} />
                                          </div>
                                        </motion.span>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                </motion.button>
                              ))}
                            </div>
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                  );
                }}
              />
              {/* Honeypot */}
              <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden name="website" onChange={(e) => form.setValue("website", e.target.value)} />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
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
                            onChange={(e) => { field.onChange(e); form.clearErrors("background"); }}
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
                          <Input
                            placeholder={t("academy.enroll.placeholders.quiz")}
                            {...field}
                            onChange={(e) => { field.onChange(e); form.clearErrors("quiz"); }}
                          />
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
                          <Textarea
                            rows={4}
                            placeholder={t("academy.enroll.placeholders.goals")}
                            value={(field.value as string) ?? ""}
                            onChange={(e) => { field.onChange(e); form.clearErrors("goals"); }}
                            onBlur={field.onBlur}
                            name={field.name}
                            ref={field.ref}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <h3 className="text-base font-medium">{t("academy.enroll.labels.availability")}</h3>
                  <FormField
                    control={form.control}
                    name="availability"
                    render={({ field }) => {
                      const selected = field.value as string | undefined;
                  const options = [
                        { value: "weekdays", label: t("academy.enroll.labels.availability.options.weekdays") },
                        { value: "evenings", label: t("academy.enroll.labels.availability.options.evenings") },
                        { value: "weekends", label: t("academy.enroll.labels.availability.options.weekends") },
                      ];
                      return (
                        <FormItem>
                          <FormLabel className="sr-only">Preferred schedule</FormLabel>
                          <FormControl>
                            <div className="flex flex-wrap gap-2">
                              {options.map((opt) => (
                                <motion.button
                                  key={opt.value}
                                  type="button"
                                  onClick={() => { field.onChange(opt.value); form.clearErrors("availability"); }}
                                  layout
                                  initial={false}
                                  animate={{
                                    backgroundColor: selected === opt.value ? "#1e3a5f" : "rgba(39,39,42,0.5)",
                                  }}
                                  whileHover={{
                                    backgroundColor: selected === opt.value ? "#1e3a5f" : "rgba(39,39,42,0.8)",
                                  }}
                                  whileTap={{
                                    backgroundColor: selected === opt.value ? "#152943" : "rgba(39,39,42,0.9)",
                                  }}
                                  className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ring-1 ring-inset ${selected === opt.value ? "text-primary ring-[hsla(0,0%,100%,0.12)]" : "text-muted-foreground ring-[hsla(0,0%,100%,0.06)]"}`}
                                >
                                  <motion.div
                                    className="relative flex items-center"
                                    animate={{ paddingRight: selected === opt.value ? "1.5rem" : "0rem" }}
                                    transition={{ ease: [0.175, 0.885, 0.32, 1.275], duration: 0.25 }}
                                  >
                                    <span>{opt.label}</span>
                                    <AnimatePresence>
                                      {selected === opt.value && (
                                        <motion.span
                                          initial={{ scale: 0, opacity: 0 }}
                                          animate={{ scale: 1, opacity: 1 }}
                                          exit={{ scale: 0, opacity: 0 }}
                                          className="absolute right-0"
                                        >
                                          <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                                            <Check className="w-3 h-3 text-primary-foreground" strokeWidth={1.5} />
                                          </div>
                                        </motion.span>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                </motion.button>
                              ))}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      );
                    }}
                  />
                </div>
              )}

              {step === 3 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("academy.enroll.labels.name")}</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Jane Doe"
                            {...field}
                            onChange={(e) => { field.onChange(e); form.clearErrors("name"); }}
                          />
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
                          <Input
                            placeholder="jane@example.com"
                            type="email"
                            {...field}
                            onChange={(e) => { field.onChange(e); form.clearErrors("email"); }}
                          />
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
            </div>
          )}

              {step === 4 && (
                <div className="space-y-6">
                  <div className="space-y-4 sm:columns-2 sm:gap-4">
                    <div className="p-4 border rounded-md mb-4 break-inside-avoid">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-sm sm:text-base font-medium leading-tight break-words flex-1">{t("academy.enroll.labels.background")}</h3>
                        <button type="button" onClick={() => setStep(0)} className="text-primary text-xs sm:text-sm inline-flex items-center gap-1 shrink-0" aria-label={t("common.edit")}>
                          <Edit2 className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">{t("common.edit")}</span>
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed tracking-[0.01em]">
                        {(() => {
                          const exp = form.getValues("experience_level") as string | undefined;
                          if (!exp) return "—";
                          const map: Record<string, string> = {
                            beginner: `1 - ${t("academy.enroll.labels.experience.options.beginner")}`,
                            intermediate: `2 - ${t("academy.enroll.labels.experience.options.intermediate")}`,
                            advanced: `3 - ${t("academy.enroll.labels.experience.options.advanced")}`,
                          };
                          return map[exp] ?? "—";
                        })()}
                      </p>
                    </div>

                    <div className="p-4 border rounded-md mb-4 break-inside-avoid">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-sm sm:text-base font-medium leading-tight break-words flex-1">{t("academy.enroll.steps.backgroundDetails")}</h3>
                        <button type="button" onClick={() => setStep(1)} className="text-primary text-xs sm:text-sm inline-flex items-center gap-1 shrink-0" aria-label={t("common.edit")}>
                          <Edit2 className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">{t("common.edit")}</span>
                        </button>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1 leading-relaxed tracking-[0.01em]">
                        <div><strong>{t("academy.enroll.labels.background")}:</strong> {String(form.getValues("background") ?? "—")}</div>
                        <div><strong>{t("academy.enroll.labels.quiz")}:</strong> {String(form.getValues("quiz") ?? "—")}</div>
                      </div>
                    </div>

                    <div className="p-4 border rounded-md mb-4 break-inside-avoid">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-sm sm:text-base font-medium leading-tight break-words flex-1">{t("academy.enroll.steps.goals")}</h3>
                        <button type="button" onClick={() => setStep(2)} className="text-primary text-xs sm:text-sm inline-flex items-center gap-1 shrink-0" aria-label={t("common.edit")}>
                          <Edit2 className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">{t("common.edit")}</span>
                        </button>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1 leading-relaxed tracking-[0.01em]">
                        <div><strong>{t("academy.enroll.labels.goals")}:</strong> {String(form.getValues("goals") ?? "—")}</div>
                        <div><strong>{t("academy.enroll.labels.availability")}:</strong> {(() => {
                          const a = form.getValues("availability") as string | undefined;
                          const map: Record<string, string> = {
                            weekdays: t("academy.enroll.labels.availability.options.weekdays"),
                            evenings: t("academy.enroll.labels.availability.options.evenings"),
                            weekends: t("academy.enroll.labels.availability.options.weekends"),
                          };
                          return a ? (map[a] ?? "—") : "—";
                        })()}</div>
                      </div>
                    </div>

                    <div className="p-4 border rounded-md mb-4 break-inside-avoid">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-sm sm:text-base font-medium leading-tight break-words flex-1">{t("academy.enroll.steps.contact")}</h3>
                        <button type="button" onClick={() => setStep(3)} className="text-primary text-xs sm:text-sm inline-flex items-center gap-1 shrink-0" aria-label={t("common.edit")}>
                          <Edit2 className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">{t("common.edit")}</span>
                        </button>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1 leading-relaxed tracking-[0.01em]">
              <div><strong>{t("academy.enroll.labels.name")}:</strong> {String(form.getValues("name") ?? "—")}</div>
              <div><strong>{t("academy.enroll.labels.email")}:</strong> {String(form.getValues("email") ?? "—")}</div>
              <div><strong>{t("academy.enroll.labels.phone")}:</strong> {String(form.getValues("phone") ?? "—")}</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <FormField
                      control={form.control}
                      name="consent"
                      render={({ field }) => {
                        const err = form.formState.errors.consent?.message as string | undefined;
                        const hasError = Boolean(err);
                        return (
                          <FormItem>
                            <FormControl>
                              <div className={`flex items-center gap-3 ${hasError ? "p-3 border border-destructive/70 rounded-md bg-destructive/5" : ""}`}>
                                <Checkbox
                                  id="consent"
                                  checked={Boolean(field.value)}
                                  onCheckedChange={(v) => { field.onChange(Boolean(v)); form.clearErrors("consent"); }}
                                  className={hasError ? "border-destructive focus-visible:ring-destructive" : undefined}
                                />
                                <label htmlFor="consent" className={`text-sm ${hasError ? "text-destructive" : ""}`}>{t("academy.enroll.labels.consent")}</label>
                              </div>
                            </FormControl>
                            {hasError && <p className="mt-2 text-sm text-destructive">{err}</p>}
                          </FormItem>
                        );
                      }}
                    />
                    <FormField
                      control={form.control}
                      name="confirm"
                      render={({ field }) => {
                        const err = form.formState.errors.confirm?.message as string | undefined;
                        const hasError = Boolean(err);
                        return (
                          <FormItem>
                            <FormControl>
                              <div className={`flex items-center gap-3 ${hasError ? "p-3 border border-destructive/70 rounded-md bg-destructive/5" : ""}`}>
                                <Checkbox
                                  id="confirm"
                                  checked={Boolean(field.value)}
                                  onCheckedChange={(v) => { field.onChange(Boolean(v)); form.clearErrors("confirm"); }}
                                  className={hasError ? "border-destructive focus-visible:ring-destructive" : undefined}
                                />
                                <label htmlFor="confirm" className={`text-sm ${hasError ? "text-destructive" : ""}`}>{t("academy.enroll.labels.confirm_data")}</label>
                              </div>
                            </FormControl>
                            {hasError && <p className="mt-2 text-sm text-destructive">{err}</p>}
                          </FormItem>
                        );
                      }}
                    />
                  </div>
            </div>
          )}
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-col sm:flex-row justify-between gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={back} disabled={step === 0} className="w-full sm:w-auto">
              {t("academy.enroll.cta.back")}
            </Button>
            {step < steps.length - 1 ? (
              <Button type="button" onClick={next} className="w-full sm:w-auto">
                {t("academy.enroll.cta.next")}
              </Button>
            ) : (
              <Button type="submit" disabled={!(Boolean(consentChecked) && Boolean(confirmChecked))} className="w-full sm:w-auto">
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