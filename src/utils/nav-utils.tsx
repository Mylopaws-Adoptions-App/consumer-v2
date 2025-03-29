import React, { createContext, useContext, useState } from 'react';
import { IntracityStep2FormType } from '@/lib/zod/intracity-travel.validations';

type IntracityContextType = {
  formData: IntracityStep2FormType | null;
  setFormData: (data: IntracityStep2FormType) => void;
};

const IntracityContext = createContext<IntracityContextType>({
  formData: null,
  setFormData: () => {},
});

export function IntracityProvider({ children }: { children: React.ReactNode }) {
  const [formData, setFormData] = useState<IntracityStep2FormType | null>(null);

  return (
    <IntracityContext.Provider value={{ formData, setFormData }}>
      {children}
    </IntracityContext.Provider>
  );
}

// Create a hook to use the context
export function useIntracityContext() {
  return useContext(IntracityContext);
}
