import { useContext } from 'react';
import { Skeleton, Typography } from 'antd';
import { useTranslation } from 'react-i18next';

import ExpenseBucketsContext from '../../../helpers/core/ExpenseBucketsContext';
import ExpenseBucketItem from './ExpenseBucketItem';
import AddExpenseBucketForm from './AddExpenseBucketForm';

const { Text } = Typography;

const ExpenseBucketsPanel = () => {
  const { t } = useTranslation();
  const { buckets, loadingBuckets } = useContext(ExpenseBucketsContext);

  return (
    <div className="flex flex-col gap-2 px-3 py-4">
      <Text type="secondary" className="px-2 text-xs font-semibold uppercase">
        {t('expenseBuckets.title')}
      </Text>

      {loadingBuckets ? (
        <Skeleton active title={false} paragraph={{ rows: 2 }} className="px-2" />
      ) : (
        <div className="flex flex-col gap-1">
          {buckets.map(bucket => (
            <ExpenseBucketItem key={bucket._id} bucket={bucket} />
          ))}
        </div>
      )}

      <AddExpenseBucketForm />
    </div>
  );
};

export default ExpenseBucketsPanel;
