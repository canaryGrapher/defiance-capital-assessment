import { useContext, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Result, Statistic } from 'antd';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';

import ContentPanel from '../components/core/layout/ContentPanel';
import EntriesTable from '../components/core/expenses/EntriesTable';
import EntryModal from '../components/core/expenses/EntryModal';
import ExpenseBucketsContext from '../helpers/core/ExpenseBucketsContext';
import MessageContext from '../helpers/core/MessageContext';

const Bucket = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { buckets, loadingBuckets, addEntry, updateEntry, removeEntry } = useContext(ExpenseBucketsContext);
  const { errorMsg } = useContext(MessageContext);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);

  const bucket = buckets.find(b => b._id === id);

  const totals = useMemo(() => {
    const entries = bucket?.entries || [];
    const income = entries.filter(e => e.type === 'income').reduce((sum, e) => sum + e.amount, 0);
    const expense = entries.filter(e => e.type === 'expense').reduce((sum, e) => sum + e.amount, 0);
    return { income, expense, balance: income - expense };
  }, [bucket]);

  if (!loadingBuckets && !bucket) {
    return <Result status="404" title={t('entries.bucketNotFound')} />;
  }

  const closeModal = () => {
    setModalOpen(false);
    setEditingEntry(null);
  };

  const handleSubmit = payload => {
    const action = editingEntry ? updateEntry(id, editingEntry._id, payload) : addEntry(id, payload);
    return action.then(closeModal).catch(err => errorMsg(null, err));
  };

  const handleRemove = entry => removeEntry(id, entry._id).catch(err => errorMsg(null, err));

  return (
    <ContentPanel
      title={bucket?.name}
      loading={loadingBuckets}
      back={() => navigate('/')}
      titleAction={
        <Button type="primary" icon={<FontAwesomeIcon icon={faPlus} />} onClick={() => setModalOpen(true)}>
          {t('entries.addEntry')}
        </Button>
      }
    >
      <div className="mb-5 flex gap-8">
        <Statistic title={t('entries.income')} value={totals.income} precision={2} valueStyle={{ color: '#16a34a' }} />
        <Statistic
          title={t('entries.expense')}
          value={totals.expense}
          precision={2}
          valueStyle={{ color: '#dc2626' }}
        />
        <Statistic
          title={t('entries.balance')}
          value={totals.balance}
          precision={2}
          valueStyle={{ color: totals.balance >= 0 ? '#16a34a' : '#dc2626' }}
        />
      </div>

      <EntriesTable
        entries={bucket?.entries || []}
        onEdit={entry => {
          setEditingEntry(entry);
          setModalOpen(true);
        }}
        onRemove={handleRemove}
      />

      <EntryModal open={modalOpen} entry={editingEntry} onSubmit={handleSubmit} onCancel={closeModal} />
    </ContentPanel>
  );
};

export default Bucket;
