import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import Api from './Api';
import AuthContext, { AuthStatus } from './AuthContext';

const ExpenseBucketsContext = createContext({});
export default ExpenseBucketsContext;

export const ExpenseBucketsProvider = ({ children }) => {
  const { authStatus } = useContext(AuthContext);

  const [buckets, setBuckets] = useState([]);
  const [loadingBuckets, setLoadingBuckets] = useState(true);

  const fetchBuckets = useCallback(
    () =>
      Api.get('/expenseBuckets').then(res => {
        setBuckets(res.data || []);
      }),
    []
  );

  const addBucket = useCallback(
    name => Api.post('/expenseBuckets', { name }).then(res => setBuckets(prev => [res.data, ...prev])),
    []
  );

  const removeBucket = useCallback(
    id => Api.delete(`/expenseBuckets/${id}`).then(() => setBuckets(prev => prev.filter(bucket => bucket._id !== id))),
    []
  );

  useEffect(() => {
    if (authStatus !== AuthStatus.SignedIn) return;

    setLoadingBuckets(true);
    fetchBuckets().finally(() => setLoadingBuckets(false));
  }, [authStatus, fetchBuckets]);

  useEffect(() => {
    if (authStatus === AuthStatus.SignedOut) setBuckets([]);
  }, [authStatus]);

  const exportedValue = useMemo(
    () => ({
      buckets,
      loadingBuckets,
      addBucket,
      removeBucket
    }),
    [buckets, loadingBuckets, addBucket, removeBucket]
  );

  return <ExpenseBucketsContext.Provider value={exportedValue}>{children}</ExpenseBucketsContext.Provider>;
};
