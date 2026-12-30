import { z } from 'zod';
import { SERVICES } from '@/lib/constants';

export const contactFormSchema = z.object({
  nombre: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  telefono: z
    .string()
    .regex(/^\d{10}$/, "El teléfono debe tener exactamente 10 dígitos"),
  // Opcional: vacío es válido; si se escribe algo, tiene que ser un correo.
  email: z.string().email("Ingrese un correo válido").or(z.literal("")),
  servicio: z.string().min(1, "Seleccione un servicio"),
  mensaje: z
    .string()
    .max(500, "El mensaje no puede exceder 500 caracteres")
    .optional()
    .or(z.literal("")),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const serviceOptions = [
  ...SERVICES.map((service) => ({
    value: service.id,
    label: service.title,
    // Nombre en inglés que ya publica la web; si faltara, se muestra el español.
    labelEn: service.titleEn ?? service.title,
  })),
  { value: "otro", label: "Otro Servicio", labelEn: "Other service" },
];

export const contactFormSchemaEn = z.object({
  nombre: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),
  telefono: z
    .string()
    .regex(/^\d{10}$/, "Phone must be exactly 10 digits"),
  email: z.string().email("Please enter a valid email").or(z.literal("")),
  servicio: z.string().min(1, "Please select a service"),
  mensaje: z
    .string()
    .max(500, "Message cannot exceed 500 characters")
    .optional()
    .or(z.literal("")),
});
