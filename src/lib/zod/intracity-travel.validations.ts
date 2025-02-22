import z from 'zod';

export const intracityStep1FormSchema = z.object({
  dateTime: z.coerce.date(),
  petId: z.string(),
});

export const intracityStep2FormSchema = z
  .object({})
  .merge(intracityStep1FormSchema);

export type IntracityStep1FormType = z.infer<typeof intracityStep1FormSchema>;
export type IntracityStep2FormType = z.infer<typeof intracityStep2FormSchema>;
