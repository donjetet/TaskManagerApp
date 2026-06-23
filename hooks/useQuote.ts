import { useState, useEffect, useCallback, useRef } from 'react';
import { QuotesApi } from '../services/quotesApi';
import { Quote } from '../types';

interface UseQuoteResult {
  quote: Quote | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
}

export function useQuote(): UseQuoteResult {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const fetchQuote = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await QuotesApi.getRandomQuote();
      if (mountedRef.current) setQuote(data);
    } catch {
      if (mountedRef.current) setError('Could not load quote');
    } finally {
      if (mountedRef.current) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  return { quote, isLoading, error, refresh: fetchQuote };
}
