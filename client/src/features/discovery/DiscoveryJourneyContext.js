import { createContext, useContext } from 'react';

export const DiscoveryJourneyContext = createContext(null);

export function useDiscoveryJourney() {
  const journey = useContext(DiscoveryJourneyContext);
  if (!journey) throw new Error('Discovery journey must be used inside its provider.');
  return journey;
}
