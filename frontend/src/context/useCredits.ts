import { useContext } from 'react';
import { CreditsContext } from './credits.context';

export function useCredits() {
  const context = useContext(CreditsContext);
  if (context === undefined) throw new Error('useCredits must be used within CreditsProvider');
  return context;
}

