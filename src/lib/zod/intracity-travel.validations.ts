import z from 'zod';

export const intracityStopsSchema = z.object({
  stopPlaceId: z.string(),
  stopPickupTime: z.coerce.date().optional(),
});

export const intracityTravelBookingSchema = z.object({
  dateTime: z.coerce.date(),
  petId: z.string(),
  startPlaceId: z.string(),
  stops: z.array(intracityStopsSchema).refine((stops) => {
    const valid1 = stops
      .slice(0, -1)
      .every((stop) => stop.stopPickupTime !== undefined);
    if (!valid1) {
      return false;
    }
  }),
});

export type IntracityTravelBookingType = z.infer<
  typeof intracityTravelBookingSchema
>;
