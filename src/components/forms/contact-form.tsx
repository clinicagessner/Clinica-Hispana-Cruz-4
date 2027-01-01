"use client";

import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { CircleNotch, CheckCircle, XCircle } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  contactFormSchema,
  contactFormSchemaEn,
  type ContactFormData,
  serviceOptions,
} from "@/lib/validations";
import { sendContactEmail } from "@/app/actions/send-contact-email";
import { trackEvent } from "@/components/tracking/conversion-events";

export function ContactForm() {
  const t = useTranslations("contact.form");
  // Solo cambia lo que se lee (opciones y avisos): el dato enviado es el mismo.
  const isEn = useLocale() === "en";
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitted },
  } = useForm<ContactFormData>({
    resolver: zodResolver(isEn ? contactFormSchemaEn : contactFormSchema),
    mode: "onTouched",
    defaultValues: {
      nombre: "",
      telefono: "",
      email: "",
      servicio: "",
      mensaje: "",
    },
  });

  // El aviso se retira a los 5 s. El temporizador se cancela si empieza otro
  // envío o se desmonta el formulario, para que no borre un estado posterior.
  useEffect(() => {
    if (status !== "success" && status !== "error") return;
    const id = setTimeout(() => setStatus("idle"), 5000);
    return () => clearTimeout(id);
  }, [status]);

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    try {
      // Generate eventID BEFORE submit for Pixel + CAPI deduplication
      const eventID = crypto.randomUUID();
      const sourceUrl = typeof window !== "undefined" ? window.location.href : "";

      const result = await sendContactEmail(data, { eventID, sourceUrl });
      if (result.success) {
        // Fire Meta Pixel Lead event — NEVER send mensaje field, NEVER re-init pixel
        if (typeof window !== "undefined" && typeof window.fbq === "function") {
          window.fbq("track", "Lead", {
            content_category: data.servicio,
            content_name: "Contact Form",
          }, { eventID });
        }
        trackEvent("formulario", { form_name: "contacto" });
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Nombre */}
      <div className="space-y-2">
        <Label htmlFor="nombre">
          {t("name")} <span className="text-destructive">*</span>
        </Label>
        <Input
          id="nombre"
          {...register("nombre")}
          placeholder={t("namePlaceholder")}
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? "nombre-error" : undefined}
          className={errors.nombre ? "border-destructive" : ""}
        />
        {errors.nombre && (
          <p id="nombre-error" className="text-sm text-destructive">
            {errors.nombre.message}
          </p>
        )}
      </div>

      {/* Teléfono */}
      <div className="space-y-2">
        <Label htmlFor="telefono">
          {t("phone")} <span className="text-destructive">*</span>
        </Label>
        <Input
          id="telefono"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          {...register("telefono", {
            onChange: (e) => {
              // Solo 10 dígitos: descarta todo lo que no sea número.
              e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
            },
          })}
          placeholder={t("phonePlaceholder")}
          aria-invalid={!!errors.telefono}
          aria-describedby={errors.telefono ? "telefono-error" : undefined}
          className={errors.telefono ? "border-destructive" : ""}
        />
        {errors.telefono && (
          <p id="telefono-error" className="text-sm text-destructive">
            {errors.telefono.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">{t("email")}</Label>
        <Input
          id="email"
          type="email"
          {...register("email")}
          placeholder={t("emailPlaceholder")}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={errors.email ? "border-destructive" : ""}
        />
        {errors.email && (
          <p id="email-error" className="text-sm text-destructive">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Servicio */}
      <div className="space-y-2">
        <Label htmlFor="servicio">
          {t("service")} <span className="text-destructive">*</span>
        </Label>
        <Controller
          control={control}
          name="servicio"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger
                id="servicio"
                aria-invalid={!!errors.servicio}
                className={errors.servicio ? "border-destructive" : ""}
              >
                <SelectValue placeholder={t("servicePlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                {serviceOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {isEn ? option.labelEn : option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.servicio && (
          <p className="text-sm text-destructive">{errors.servicio.message}</p>
        )}
      </div>

      {/* Mensaje */}
      <div className="space-y-2">
        <Label htmlFor="mensaje">{t("message")}</Label>
        <Textarea
          id="mensaje"
          {...register("mensaje")}
          placeholder={t("messagePlaceholder")}
          rows={4}
          className={errors.mensaje ? "border-destructive" : ""}
        />
        {errors.mensaje && (
          <p className="text-sm text-destructive">{errors.mensaje.message}</p>
        )}
        <p className="text-[11px] text-slate-muted leading-snug">
          {t("sensitiveNote")}
        </p>
      </div>

      {/* Alerta general cuando se intenta enviar con errores */}
      {isSubmitted && Object.keys(errors).length > 0 && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-center gap-2 text-destructive bg-error-light p-3 rounded-lg text-sm"
        >
          <XCircle className="size-5 shrink-0" weight="fill" />
          <p>{t("checkFields")}</p>
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <>
            <CircleNotch className="size-5 mr-2 animate-spin" />
            {t("submitting")}
          </>
        ) : (
          t("submit")
        )}
      </Button>

      {/* Status Messages */}
      {status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 text-success bg-success-light p-4 rounded-lg"
        >
          <CheckCircle className="size-5" weight="fill" />
          <p>{t("success")}</p>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-center gap-2 text-destructive bg-error-light p-4 rounded-lg"
        >
          <XCircle className="size-5" weight="fill" />
          <p>{t("error")}</p>
        </div>
      )}
    </form>
  );
}
