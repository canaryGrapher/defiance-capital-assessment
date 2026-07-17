import { useContext, useState } from 'react';
import { Button, Input } from 'antd';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';

import ExpenseBucketsContext from '../../../helpers/core/ExpenseBucketsContext';
import MessageContext from '../../../helpers/core/MessageContext';

const AddExpenseBucketForm = () => {
  const { t } = useTranslation();
  const { addBucket } = useContext(ExpenseBucketsContext);
  const { errorMsg } = useContext(MessageContext);

  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);

  const reset = () => {
    setAdding(false);
    setName('');
  };

  const submit = () => {
    const trimmedName = name.trim();
    if (!trimmedName) return reset();

    setSaving(true);
    return addBucket(trimmedName)
      .then(reset)
      .catch(err => {
        errorMsg(null, err);
      })
      .finally(() => setSaving(false));
  };

  if (!adding) {
    return (
      <Button type="dashed" block icon={<FontAwesomeIcon icon={faPlus} />} onClick={() => setAdding(true)}>
        {t('expenseBuckets.add')}
      </Button>
    );
  }

  return (
    <Input
      autoFocus
      disabled={saving}
      value={name}
      placeholder={t('expenseBuckets.namePlaceholder')}
      onChange={e => setName(e.target.value)}
      onPressEnter={submit}
      onBlur={submit}
    />
  );
};

export default AddExpenseBucketForm;
