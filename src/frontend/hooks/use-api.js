import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';

export function useApi(path, enabled = true) {
  const [state, setState] = useState({ data: null, loading: enabled, error: null });
  const reload = useCallback(async () => {
    if (!enabled) return;
    setState((current) => ({ ...current, loading: true, error: null }));
    try {
      const data = await api(path);
      setState({ data, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error });
    }
  }, [path, enabled]);

  useEffect(() => { reload(); }, [reload]);
  return { ...state, reload };
}
