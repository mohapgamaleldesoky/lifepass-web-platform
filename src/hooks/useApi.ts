import { useCallback, useEffect, useRef, useState } from 'react';
import { api, toApiError } from '../api';
import type { ApiError } from '../api';

interface ApiState<T> {
  data: T | undefined;
  loading: boolean;
  error: ApiError | undefined;
}

/**
 * Runs one API call and tracks loading / error state.
 * `request` must be stable (wrap it in useCallback) or passed inline with deps.
 */
export function useApi<T>(request: () => Promise<T>, deps: unknown[] = []) {
  const [state, setState] = useState<ApiState<T>>({ data: undefined, loading: true, error: undefined });
  const requestRef = useRef(request);
  requestRef.current = request;
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    let alive = true;
    setState((prev) => ({ data: prev.data, loading: true, error: undefined }));
    requestRef
      .current()
      .then((data) => {
        if (alive) setState({ data, loading: false, error: undefined });
      })
      .catch((error: unknown) => {
        if (alive) setState({ data: undefined, loading: false, error: toApiError(error) });
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, nonce]);

  const reload = useCallback(() => setNonce((value) => value + 1), []);
  const setData = useCallback((updater: (current: T | undefined) => T | undefined) => {
    setState((prev) => ({ ...prev, data: updater(prev.data) }));
  }, []);

  return { ...state, reload, setData, api };
}
