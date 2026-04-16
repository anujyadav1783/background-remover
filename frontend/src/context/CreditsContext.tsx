import { useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import { fetchDashboard } from '../services/dashboard';
import type { UserCredits } from '../types';
import { CreditsContext } from './credits.context';

export function CreditsProvider({ children }: { children: ReactNode }) {
  const [credits, setCredits] = useState<UserCredits | null>(null);
  const [loading, setLoading] = useState(false);

  const refreshCredits = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchDashboard();
      setCredits(data.credits);
    } catch {
      // silently fail — user may not be logged in
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <CreditsContext.Provider value={{ credits, refreshCredits, loading }}>
      {children}
    </CreditsContext.Provider>
  );
}
