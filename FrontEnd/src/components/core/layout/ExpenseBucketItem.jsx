import { useContext, useState } from 'react';
import { useMatch, useNavigate } from 'react-router-dom';
import { Button, Input, Popconfirm, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashAlt, faFolder, faPen } from '@fortawesome/free-solid-svg-icons';

import ExpenseBucketsContext from '../../../helpers/core/ExpenseBucketsContext';
import MessageContext from '../../../helpers/core/MessageContext';

const { Text } = Typography;

const ExpenseBucketItem = ({ bucket }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const match = useMatch('/buckets/:id');
  const activeId = match?.params?.id;
  const { removeBucket, updateBucket } = useContext(ExpenseBucketsContext);
  const { errorMsg } = useContext(MessageContext);

  const [removing, setRemoving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(bucket.name);
  const [saving, setSaving] = useState(false);

  const isActive = activeId === bucket._id;

  const handleRemove = () => {
    setRemoving(true);
    return removeBucket(bucket._id)
      .then(() => {
        if (isActive) navigate('/');
      })
      .catch(err => {
        setRemoving(false);
        errorMsg(null, err);
      });
  };

  const startEditing = e => {
    e.stopPropagation();
    setName(bucket.name);
    setEditing(true);
  };

  const submitRename = () => {
    const trimmed = name.trim();
    if (!trimmed || trimmed === bucket.name) return setEditing(false);

    setSaving(true);
    return updateBucket(bucket._id, { name: trimmed })
      .then(() => setEditing(false))
      .catch(err => errorMsg(null, err))
      .finally(() => setSaving(false));
  };

  if (editing) {
    return (
      <Input
        autoFocus
        size="small"
        disabled={saving}
        value={name}
        onChange={e => setName(e.target.value)}
        onPressEnter={submitRename}
        onBlur={submitRename}
      />
    );
  }

  return (
    <div
      className={`group flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-1 hover:bg-black/5 ${
        isActive ? 'bg-black/5' : ''
      }`}
      onClick={() => navigate(`/buckets/${bucket._id}`)}
      onKeyDown={e => e.key === 'Enter' && navigate(`/buckets/${bucket._id}`)}
      role="button"
      tabIndex={0}
    >
      <span className="flex min-w-0 items-center gap-2">
        <FontAwesomeIcon icon={faFolder} className="text-primary" />
        <Text ellipsis className="max-w-[120px]">
          {bucket.name}
        </Text>
      </span>
      <span className="flex items-center">
        <Button
          type="text"
          size="small"
          className="opacity-0 group-hover:opacity-100"
          icon={<FontAwesomeIcon icon={faPen} />}
          onClick={startEditing}
        />
        <Popconfirm
          placement="right"
          title={t('common.sureToDelete')}
          onConfirm={handleRemove}
          okText={t('common.yes')}
          cancelText={t('common.no')}
        >
          <Button
            type="text"
            size="small"
            loading={removing}
            className="opacity-0 group-hover:opacity-100"
            icon={<FontAwesomeIcon icon={faTrashAlt} />}
            onClick={e => e.stopPropagation()}
          />
        </Popconfirm>
      </span>
    </div>
  );
};

export default ExpenseBucketItem;
