import { useEffect, useState } from 'react';

type Loader<T> = () => Promise<T>;

const results = new Map<Loader<unknown>, unknown>();
const requests = new Map<Loader<unknown>, Promise<unknown>>();

/** Run a loader once per visit. Failures are forgotten, so the next call retries. */
export function preload<T>(load: Loader<T>): Promise<T> {
  let request = requests.get(load) as Promise<T> | undefined;
  if (!request) {
    request = load().then(
      (data) => {
        results.set(load, data);
        return data;
      },
      (error) => {
        requests.delete(load);
        throw error;
      }
    );
    requests.set(load, request);
  }
  return request;
}

/** Data from a loader, available on the first render if it has already loaded. Pass a module-level function. */
export function useCached<T>(load: Loader<T>): { data?: T; failed: boolean } {
  const [data, setData] = useState(() => results.get(load) as T | undefined);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    preload(load).then(setData, (error) => {
      console.error(error);
      setFailed(true);
    });
  }, [load]);

  return { data, failed };
}
