import { useEffect, useState } from "react";

/** Runs an async loader (e.g. an API call) and tracks data / loading / error. */
export function useAsync(loader, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    const ctrl = new AbortController();
    setState(s => ({ ...s, loading: true, error: null }));
    loader({ signal: ctrl.signal })
      .then(data => !ctrl.signal.aborted && setState({ data, loading: false, error: null }))
      .catch(error => !ctrl.signal.aborted && setState({ data: null, loading: false, error }));
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
