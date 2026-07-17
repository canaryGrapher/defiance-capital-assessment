import { useContext } from 'react';
import { Result } from 'antd';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook, faFolderPlus } from '@fortawesome/free-solid-svg-icons';

import ContentPanel from '../components/core/layout/ContentPanel';
import ExpenseBucketsContext from '../helpers/core/ExpenseBucketsContext';

const Home = () => {
  const { t } = useTranslation();
  const { buckets, loadingBuckets } = useContext(ExpenseBucketsContext);

  const noBuckets = !loadingBuckets && buckets.length === 0;

  return (
    <ContentPanel title="Fullstack Test" loading={loadingBuckets}>
      {noBuckets ? (
        <Result
          icon={<FontAwesomeIcon icon={faFolderPlus} size="4x" className="text-primary" />}
          title={t('expenseBuckets.getStarted')}
        />
      ) : (
        <Result
          icon={<FontAwesomeIcon icon={faBook} size="4x" className="text-primary" />}
          title="Expense and Income Diary"
          subTitle="Create an application to track daily expenses and incomes. Users should be able
        to add, read, update, and delete expense and income entries."
        />
      )}
    </ContentPanel>
  );
};

export default Home;
