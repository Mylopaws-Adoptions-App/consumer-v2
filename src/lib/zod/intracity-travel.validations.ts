import z from 'zod';
import { placeDetailsSchema } from '@/modules/places/schemas';

export const intracityStep1FormSchema = z.object({
  dateTime: z.coerce.date(),
  petId: z.string(),
});

export const intracityStop = z
  .object({
    place: placeDetailsSchema.nullable(),
    pickupTime: z.date(),
  })
  .superRefine((arg, ctx) => {
    if (arg.place && arg.pickupTime) {
      return true;
    }
    console.log('Place not Selected');
    if (!arg.place) {
      ctx.addIssue({
        message: 'Place not Selected',
        code: 'custom',
      });
    }
  });

export const intracityStep2FormSchema = z.object({
  stops: z.array(intracityStop),
});

export type IntracityStep1FormType = z.infer<typeof intracityStep1FormSchema>;
export type IntracityStep2FormType = z.infer<typeof intracityStep2FormSchema>;
export type IntracityStop = z.infer<typeof intracityStop>;
