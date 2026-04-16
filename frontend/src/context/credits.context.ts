import { createContext } from 'react';
import type { UserCredits } from '../types';

export interface CreditsContextType {
  credits: UserCredits | null;
  refreshCredits: () => Promise<void>;
  loading: boolean;
}

export const CreditsContext = createContext<CreditsContextType | undefined>(undefined);

