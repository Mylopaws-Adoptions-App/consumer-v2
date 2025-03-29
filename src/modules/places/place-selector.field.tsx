import {
  Controller,
  FieldPathByValue,
  FieldValues,
  UseFormReturn,
} from 'react-hook-form';
import { PlaceDetails } from '@/modules/places/types';
import {
  PlacesSelector,
  PlacesSelectorProps,
} from '@/modules/places/place-selector';

export type PlacesSelectorFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPathByValue<TFieldValues, PlaceDetails | null>,
> = {
  name: TName;
  // nextFocus?: Path<TFieldValues>;
  form: UseFormReturn<TFieldValues>;
} & Omit<PlacesSelectorProps, 'selectedPlace' | 'setSelectedPlace'>;

export function PlacesSelectorField<
  TFieldValues extends FieldValues,
  TName extends FieldPathByValue<TFieldValues, PlaceDetails | null>,
>({
  name,
  form,
  // nextFocus,
  ...props
}: PlacesSelectorFieldProps<TFieldValues, TName>) {
  return (
    <Controller
      control={form.control}
      name={name}
      render={({ field }) => {
        return (
          <PlacesSelector
            selectedPlace={field.value}
            setSelectedPlace={field.onChange}
            {...props}
          />
        );
      }}
    />
  );
}
