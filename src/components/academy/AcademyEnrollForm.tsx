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

const createEnrollmentSchema = (t: (key: string) => string) =>
  z.object({
    name: z
      .string({ required_error: t("academy.enroll.validation.name.required") })
      .min(2, { message: t("academy.enroll.validation.name.min") }),
    email: z
      .string({ required_error: t("academy.enroll.validation.email.required") })
      .email({ message: t("academy.enroll.validation.email.invalid") }),
    phone: z.string().optional().or(z.literal("")),
    experience_level: emptyToUndefined(z.enum(["beginner", "intermediate", "advanced"])).optional(),
    background: emptyToUndefined(z.string()).optional(),
    goals: emptyToUndefined(z.string()).optional(),
    availability: emptyToUndefined(z.enum(["weekdays", "evenings", "weekends"])).optional(),
    quiz: z.string().optional(),
    consent: z.boolean().refine((v) => v === true, {
      message: t("academy.enroll.validation.consent.required"),
    }),
    confirmData: z.boolean().optional(), // Проверяется отдельно при отправке
    website: z.string().optional(), // honeypot
  });

type EnrollmentValues = z.infer<ReturnType<typeof createEnrollmentSchema>>;

interface AcademyEnrollFormProps {
  course: string;
  onSuccess?: () => void;
}

const AcademyEnrollForm: React.FC<AcademyEnrollFormProps> = ({ course, onSuccess }) => {
  const { t, lang } = useI18n();
  const [step, setStep] = useState(0);
  const [showErrors, setShowErrors] = useState(false);
  const [showConfirmError, setShowConfirmError] = useState(false);

  const enrollmentSchema = useMemo(() => createEnrollmentSchema(t), [t]);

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
      confirmData: false,
      website: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
    criteriaMode: "all",
  });

  // Сбрасываем форму при монтировании компонента
  React.useEffect(() => {
    form.reset();
    setShowErrors(false);
    setShowConfirmError(false);
    setStep(0);
  }, []);

  // Скрываем блок ошибок при начале редактирования (только для первых 3 шагов)
  React.useEffect(() => {
    if (showErrors && step < 3) {
      const subscription = form.watch(() => {
        // Скрываем ошибки только после того, как пользователь начал что-то менять
        if (form.formState.isDirty) {
          setShowErrors(false);
        }
      });
      return () => subscription.unsubscribe();
    }
  }, [showErrors, form, form.formState.isDirty, step]);

  // Сбрасываем showErrors при переходе на последний шаг
  React.useEffect(() => {
    if (step === 3) {
      setShowErrors(false);
    }
  }, [step]);

  // Сбрасываем showConfirmError при изменении чекбокса подтверждения
  React.useEffect(() => {
    if (step === 3 && form.getValues("confirmData") && showConfirmError) {
      setShowConfirmError(false);
    }
  }, [form.watch("confirmData"), step, showConfirmError, form]);


  const steps = useMemo(() => [
    t("academy.enroll.steps.about"),
    t("academy.enroll.steps.background"),
    t("academy.enroll.steps.goals"),
    t("academy.enroll.steps.review"),
  ], [t]);

  const next = async () => {
    try {
      if (step === 0) {
        // Простая валидация - проверяем значения напрямую
        const name = form.getValues("name");
        const email = form.getValues("email");
        const consent = form.getValues("consent");
        
        const errors: string[] = [];
        
        if (!name || name.length < 2) {
          errors.push(`${t("academy.enroll.labels.name")}: ${t("academy.enroll.validation.name.min")}`);
        }
        
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          errors.push(`${t("academy.enroll.labels.email")}: ${t("academy.enroll.validation.email.invalid")}`);
        }
        
        if (!consent) {
          errors.push(t("academy.enroll.validation.consent.required"));
        }
        
        if (errors.length > 0) {
          // Показываем индикатор ошибок
          setShowErrors(true);
          return;
        }
      } else if (step === 1) {
        // Валидация для шага "Опыт"
        const experience_level = form.getValues("experience_level");
        const background = form.getValues("background");
        
        const errors: string[] = [];
        
        if (!experience_level) {
          errors.push(`${t("academy.enroll.labels.experience_level")}: ${t("academy.enroll.validation.experience_level.required")}`);
        }
        
        if (!background || background.trim().length < 10) {
          errors.push(`${t("academy.enroll.labels.background")}: ${t("academy.enroll.validation.background.min")}`);
        }
        
        if (errors.length > 0) {
          // Показываем индикатор ошибок
          setShowErrors(true);
          return;
        }
      } else if (step === 2) {
        // Валидация для шага "Цели"
        const goals = form.getValues("goals");
        const availability = form.getValues("availability");
        const quiz = form.getValues("quiz");
        
        const errors: string[] = [];
        
        if (!goals || goals.trim().length < 10) {
          errors.push(`${t("academy.enroll.labels.goals")}: ${t("academy.enroll.validation.goals.min")}`);
        }
        
        if (!availability) {
          errors.push(`${t("academy.enroll.labels.availability")}: ${t("academy.enroll.validation.availability.required")}`);
        }
        
        if (!quiz || quiz.trim().length < 5) {
          errors.push(`${t("academy.enroll.labels.quiz")}: ${t("academy.enroll.validation.quiz.min")}`);
        }
        
        if (errors.length > 0) {
          // Показываем индикатор ошибок
          setShowErrors(true);
          return;
        }
      }
      
      // Если все проверки пройдены, сбрасываем ошибки и переходим дальше
      setShowErrors(false);
      const newStep = Math.min(step + 1, steps.length - 1);
      setStep(newStep);
    } catch (err) {
      setShowErrors(true);
    }
  };

  const back = () => {
    const newStep = Math.max(step - 1, 0);
    setStep(newStep);
    // Сбрасываем ошибки при уходе с последнего шага
    if (step === 3) {
      setShowConfirmError(false);
    }
    // Сбрасываем showErrors при переходе на последний шаг
    if (newStep === 3) {
      setShowErrors(false);
    }
  };

  const onSubmit = async (values: EnrollmentValues) => {
    // Проверяем подтверждение данных
    if (!values.confirmData) {
      // Помечаем поле как touched и показываем ошибку
      form.setValue("confirmData", false, {
        shouldTouch: true,
        shouldDirty: true,
        shouldValidate: true,
      });
      
      // Показываем визуальное уведомление
      setShowConfirmError(true);
      
      // Прокручиваем к чекбоксу
      const confirmElement = document.getElementById("confirmData");
      if (confirmElement) {
        confirmElement.scrollIntoView({ behavior: "smooth", block: "center" });
        confirmElement.focus();
      }
      
      return;
    }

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
      // Просто показываем ошибку в консоли для отладки
      console.error("Supabase error:", error);
      // Показываем пользователю уведомление об ошибке отправки
      toast({
        title: t("academy.enroll.toast.error"),
        description: error.message || t("academy.enroll.toast.error"),
        variant: "destructive",
        duration: 5000,
      });
      return;
    }

    // Показываем уведомление об успешной отправке
    toast({
      title: t("academy.enroll.toast.successTitle"),
      description: t("academy.enroll.toast.successDescription"),
      variant: "default",
      duration: 5000,
    });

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
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">

          {step === 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field, fieldState }) => {
                  const hasError = fieldState.error || (showErrors && (!field.value || field.value.length < 2));
                  return (
                    <FormItem>
                      <FormLabel htmlFor="name" className={hasError ? "text-red-600 dark:text-red-400" : ""}>
                        {t("academy.enroll.labels.name")} <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input 
                          id="name"
                          placeholder="Jane Doe" 
                          aria-invalid={!!hasError}
                          autoComplete="name"
                          className={hasError ? "border-red-500 focus-visible:ring-red-500" : ""}
                          {...field} 
                        />
                      </FormControl>
                      {hasError && (
                        <p className="text-sm text-red-600 dark:text-red-400">
                          {t("academy.enroll.validation.name.min")}
                        </p>
                      )}
                    </FormItem>
                  );
                }}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field, fieldState }) => {
                  const hasError = fieldState.error || (showErrors && (!field.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)));
                  return (
                    <FormItem>
                      <FormLabel htmlFor="email" className={hasError ? "text-red-600 dark:text-red-400" : ""}>
                        {t("academy.enroll.labels.email")} <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input 
                          id="email"
                          placeholder="jane@example.com" 
                          type="email"
                          aria-invalid={!!hasError}
                          autoComplete="email"
                          className={hasError ? "border-red-500 focus-visible:ring-red-500" : ""}
                          {...field} 
                        />
                      </FormControl>
                      {hasError && (
                        <p className="text-sm text-red-600 dark:text-red-400">
                          {t("academy.enroll.validation.email.invalid")}
                        </p>
                      )}
                    </FormItem>
                  );
                }}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>{t("academy.enroll.labels.phone")}</FormLabel>
                    <FormControl>
                      <Input placeholder="+1 555 000 0000" autoComplete="tel" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Consent */}
              <FormField
                control={form.control}
                name="consent"
                render={({ field, fieldState }) => {
                  const hasError = fieldState.error || (showErrors && !field.value);
                  return (
                    <FormItem className="md:col-span-2">
                        <div className={`flex items-center gap-3 ${hasError ? "p-3 border border-red-500 rounded-md bg-red-50 dark:bg-red-950/20" : ""}`}>
                          <input
                            id="consent"
                            type="checkbox"
                            className={`h-4 w-4 ${hasError ? "border-red-500" : ""}`}
                            checked={field.value}
                            onChange={(e) => field.onChange((e.target as HTMLInputElement).checked)}
                            name={field.name}
                            ref={field.ref}
                          />
                          <label htmlFor="consent" className={`text-sm ${hasError ? "text-red-700 dark:text-red-400" : ""}`}>
                            {t("academy.enroll.labels.consent")} <span className="text-red-500">*</span>
                          </label>
                        </div>
                        {hasError && (
                          <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                            {t("academy.enroll.validation.consent.required")}
                          </p>
                        )}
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
                name="experience_level"
                render={({ field, fieldState }) => {
                  const hasError = fieldState.error || (showErrors && !field.value);
                  return (
                    <FormItem>
                      <FormLabel className={hasError ? "text-red-600 dark:text-red-400" : ""}>
                        {t("academy.enroll.labels.experience")} <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={(field.value as string | undefined)}
                          className={`grid grid-cols-1 md:grid-cols-3 gap-3 ${hasError ? "p-3 border border-red-500 rounded-md bg-red-50 dark:bg-red-950/20" : ""}`}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="beginner" id="exp-beg" />
                            <label htmlFor="exp-beg" className={`text-sm ${hasError ? "text-red-700 dark:text-red-400" : ""}`}>
                              {t("academy.enroll.labels.experience.options.beginner")}
                            </label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="intermediate" id="exp-int" />
                            <label htmlFor="exp-int" className={`text-sm ${hasError ? "text-red-700 dark:text-red-400" : ""}`}>
                              {t("academy.enroll.labels.experience.options.intermediate")}
                            </label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="advanced" id="exp-adv" />
                            <label htmlFor="exp-adv" className={`text-sm ${hasError ? "text-red-700 dark:text-red-400" : ""}`}>
                              {t("academy.enroll.labels.experience.options.advanced")}
                            </label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      {hasError && (
                        <p className="text-sm text-red-600 dark:text-red-400">
                          {t("academy.enroll.validation.experience_level.required")}
                        </p>
                      )}
                    </FormItem>
                  );
                }}
              />
              <FormField
                control={form.control}
                name="background"
                render={({ field, fieldState }) => {
                  const hasError = fieldState.error || (showErrors && (!field.value || field.value.trim().length < 10));
                  return (
                    <FormItem>
                      <FormLabel className={hasError ? "text-red-600 dark:text-red-400" : ""}>
                        {t("academy.enroll.labels.background")} <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          rows={4}
                          placeholder={t("academy.enroll.placeholders.background")}
                          value={(field.value as string) ?? ""}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          name={field.name}
                          ref={field.ref}
                          className={`resize-none ${hasError ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        />
                      </FormControl>
                      {hasError && (
                        <p className="text-sm text-red-600 dark:text-red-400">
                          {t("academy.enroll.validation.background.min")}
                        </p>
                      )}
                    </FormItem>
                  );
                }}
              />
              <FormField
                control={form.control}
                name="quiz"
                render={({ field, fieldState }) => {
                  const hasError = fieldState.error || (showErrors && (!field.value || field.value.trim().length < 5));
                  return (
                    <FormItem>
                      <FormLabel className={hasError ? "text-red-600 dark:text-red-400" : ""}>
                        {t("academy.enroll.labels.quiz")} <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Project-based / Hands-on / Lecture" 
                          className={hasError ? "border-red-500 focus-visible:ring-red-500" : ""}
                          {...field} 
                        />
                      </FormControl>
                      {hasError && (
                        <p className="text-sm text-red-600 dark:text-red-400">
                          {t("academy.enroll.validation.quiz.min")}
                        </p>
                      )}
                    </FormItem>
                  );
                }}
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="goals"
                render={({ field, fieldState }) => {
                  const hasError = fieldState.error || (showErrors && (!field.value || field.value.trim().length < 10));
                  return (
                    <FormItem>
                      <FormLabel className={hasError ? "text-red-600 dark:text-red-400" : ""}>
                        {t("academy.enroll.labels.goals")} <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea 
                          rows={4} 
                          placeholder={t("academy.enroll.placeholders.goals")} 
                          value={(field.value as string) ?? ""} 
                          onChange={field.onChange} 
                          onBlur={field.onBlur} 
                          name={field.name} 
                          ref={field.ref}
                          className={`resize-none ${hasError ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        />
                      </FormControl>
                      {hasError && (
                        <p className="text-sm text-red-600 dark:text-red-400">
                          {t("academy.enroll.validation.goals.min")}
                        </p>
                      )}
                    </FormItem>
                  );
                }}
              />
              <FormField
                control={form.control}
                name="availability"
                render={({ field, fieldState }) => {
                  const hasError = fieldState.error || (showErrors && !field.value);
                  return (
                    <FormItem>
                      <FormLabel className={hasError ? "text-red-600 dark:text-red-400" : ""}>
                        {t("academy.enroll.labels.availability")} <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={(field.value as string | undefined)}
                          className={`grid grid-cols-1 md:grid-cols-3 gap-3 ${hasError ? "p-3 border border-red-500 rounded-md bg-red-50 dark:bg-red-950/20" : ""}`}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="weekdays" id="avl-wd" />
                            <label htmlFor="avl-wd" className={`text-sm ${hasError ? "text-red-700 dark:text-red-400" : ""}`}>
                              {t("academy.enroll.labels.availability.options.weekdays")}
                            </label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="evenings" id="avl-eve" />
                            <label htmlFor="avl-eve" className={`text-sm ${hasError ? "text-red-700 dark:text-red-400" : ""}`}>
                              {t("academy.enroll.labels.availability.options.evenings")}
                            </label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="weekends" id="avl-wk" />
                            <label htmlFor="avl-wk" className={`text-sm ${hasError ? "text-red-700 dark:text-red-400" : ""}`}>
                              {t("academy.enroll.labels.availability.options.weekends")}
                            </label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      {hasError && (
                        <p className="text-sm text-red-600 dark:text-red-400">
                          {t("academy.enroll.validation.availability.required")}
                        </p>
                      )}
                    </FormItem>
                  );
                }}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">

              <div className="bg-muted/30 p-6 rounded-lg space-y-3 text-sm">
                <h3 className="text-lg font-semibold mb-4">{t("academy.enroll.steps.review")}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <strong className="text-foreground">Course:</strong>
                    <p className="text-muted-foreground">{course || "—"}</p>
                  </div>
                  <div>
                    <strong className="text-foreground">{t("academy.enroll.labels.name")}:</strong>
                    <p className="text-muted-foreground">{String(form.getValues("name") ?? "—")}</p>
                  </div>
                  <div>
                    <strong className="text-foreground">{t("academy.enroll.labels.email")}:</strong>
                    <p className="text-muted-foreground">{String(form.getValues("email") ?? "—")}</p>
                  </div>
                  <div>
                    <strong className="text-foreground">{t("academy.enroll.labels.phone")}:</strong>
                    <p className="text-muted-foreground">{String(form.getValues("phone") || "—")}</p>
                  </div>
                  <div>
                    <strong className="text-foreground">{t("academy.enroll.labels.experience")}:</strong>
                    <p className="text-muted-foreground">{form.getValues("experience_level") ? t(`academy.enroll.labels.experience.options.${form.getValues("experience_level")}`) : "—"}</p>
                  </div>
                  <div>
                    <strong className="text-foreground">{t("academy.enroll.labels.availability")}:</strong>
                    <p className="text-muted-foreground">{form.getValues("availability") ? t(`academy.enroll.labels.availability.options.${form.getValues("availability")}`) : "—"}</p>
                  </div>
                  <div className="md:col-span-2">
                    <strong className="text-foreground">{t("academy.enroll.labels.background")}:</strong>
                    <p className="text-muted-foreground whitespace-pre-wrap">{String(form.getValues("background") || "—")}</p>
                  </div>
                  <div className="md:col-span-2">
                    <strong className="text-foreground">{t("academy.enroll.labels.goals")}:</strong>
                    <p className="text-muted-foreground whitespace-pre-wrap">{String(form.getValues("goals") || "—")}</p>
                  </div>
                  <div className="md:col-span-2">
                    <strong className="text-foreground">{t("academy.enroll.labels.quiz")}:</strong>
                    <p className="text-muted-foreground">{String(form.getValues("quiz") || "—")}</p>
                  </div>
                </div>
              </div>

              {/* Confirmation checkbox */}
              <FormField
                control={form.control}
                name="confirmData"
                render={({ field, fieldState }) => {
                  const hasError = fieldState.error || (showConfirmError && !field.value);
                  return (
                    <FormItem>
                      <div className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-colors ${
                        hasError 
                          ? "border-red-500 bg-red-50 dark:bg-red-950/20 animate-pulse" 
                          : "border-primary/20 bg-primary/5 hover:border-primary/40"
                      }`}>
                        <input
                          id="confirmData"
                          type="checkbox"
                          className={`h-5 w-5 cursor-pointer ${hasError ? "border-red-500 accent-red-500" : "accent-primary"}`}
                          checked={field.value}
                          onChange={(e) => {
                            field.onChange((e.target as HTMLInputElement).checked);
                          }}
                          name={field.name}
                          ref={field.ref}
                        />
                        <label htmlFor="confirmData" className={`text-sm font-medium cursor-pointer ${hasError ? "text-red-700 dark:text-red-400" : ""}`}>
                          {t("academy.enroll.labels.confirmData")} <span className="text-red-500">*</span>
                        </label>
                      </div>
                      {hasError && (
                        <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                          {t("academy.enroll.validation.confirmData.required")}
                        </p>
                      )}
                    </FormItem>
                  );
                }}
              />
            </div>
          )}

          <div className="flex justify-between pt-6 mt-6 border-t border-lime/10">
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
