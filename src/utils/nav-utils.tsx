import React, { createContext, useContext, useState } from 'react';
import { IntracityStop } from '@/lib/zod/intracity-travel.validations';

export type RideType = 'HATCHBACK' | 'SUV' | 'VAN';

export type RideOptions = {
  optionValue: RideType;
  actualPrice: number;
  discount: number;
  discountedPrice: number;
};

type IntracityContextType = {
  petId: string | null;
  setPetId: (petId: string) => void;
  stops: IntracityStop[] | null;
  setStops: (data: IntracityStop[]) => void;
  rideType: RideType | null;
  setRideType: (data: RideType) => void;
};

const IntracityContext = createContext<IntracityContextType>({
  petId: null,
  setPetId: () => {},
  stops: null,
  setStops: () => {},
  rideType: null,
  setRideType: () => {},
});

export function IntracityProvider({ children }: { children: React.ReactNode }) {
  const [petId, setPetId] = useState<string | null>(null);
  const [rideType, setRideType] = useState<RideType | null>(null);
  const [stops, setStops] = useState<IntracityStop[] | null>(null);

  return (
    <IntracityContext.Provider
      value={{
        petId,
        setPetId,
        stops,
        setStops,
        rideType,
        setRideType,
      }}
    >
      {children}
    </IntracityContext.Provider>
  );
}

// Create a hook to use the context
export function useIntracityContext() {
  return useContext(IntracityContext);
}
