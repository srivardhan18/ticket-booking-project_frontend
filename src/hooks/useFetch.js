import { useEffect, useState } from "react";
import api from "../api";

export default function useFetch(path, options = {}) {
  const [data, setData] = useState(options.initialData ?? null);
  const [loading, setLoading] = useState(!options.skip);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (options.skip) return;
    let cancelled = false;

    setLoading(true);
    api
      .get(path, { params: options.params })
      .then((res) => {
        if (!cancelled) setData(res.data);
      })
      .catch((err) => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [path, JSON.stringify(options.params), options.skip]);

  return { data, loading, error, setData };
}
