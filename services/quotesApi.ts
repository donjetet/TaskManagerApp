import { Quote } from '../types';

const BASE_URL = 'https://dummyjson.com';
const TIMEOUT_MS = 5000;

function isValidQuote(data: unknown): data is Quote {
  return (
    typeof data === 'object' &&
    data !== null &&
    typeof (data as Record<string, unknown>).quote === 'string' &&
    typeof (data as Record<string, unknown>).author === 'string'
  );
}

export const QuotesApi = {
  async getRandomQuote(): Promise<Quote> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const response = await fetch(`${BASE_URL}/quotes/random`, {
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch quote: ${response.status}`);
      }
      const data: unknown = await response.json();
      if (!isValidQuote(data)) {
        throw new Error('Invalid quote response shape');
      }
      return data;
    } finally {
      clearTimeout(timeout);
    }
  },
};
