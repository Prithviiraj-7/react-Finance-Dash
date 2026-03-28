import { useState, useEffect } from 'react';
import { getCurrencyRates } from '../services/api';

export function useCurrency(baseCurrency = 'INR') {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getCurrencyRates(baseCurrency)
      .then((data) => {
        if (!cancelled) {
          setRates(data.rates);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, [baseCurrency]);

  const convert = (amount, toCurrency) => {
    if (!rates || !rates[toCurrency]) return null;
    return (amount * rates[toCurrency]).toFixed(2);
  };

  return { rates, loading, error, convert };
}
