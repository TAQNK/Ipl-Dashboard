import { useEffect, useState } from "react";

export function useResource(loader, key) {
  const [revision, setRevision] = useState(0);
  const [state, setState] = useState({ key: null, data: null, error: null });
  useEffect(() => {
    const controller = new AbortController();
    loader(controller.signal).then(
      (data) => { if (!controller.signal.aborted) setState({ key, data, error: null }); },
      (error) => { if (!controller.signal.aborted) setState({ key, data: null, error }); }
    );
    return () => controller.abort();
  }, [loader, key, revision]);
  return {
    data: state.key === key ? state.data : null,
    error: state.key === key ? state.error : null,
    loading: state.key !== key,
    retry: () => { setState({ key: null, data: null, error: null }); setRevision((n) => n + 1); },
  };
}

