import { useContext, useState } from 'react';
import { Button, Popconfirm, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashAlt, faFolder } from '@fortawesome/free-solid-svg-icons';

import ExpenseBucketsContext from '../../../helpers/core/ExpenseBucketsContext';
import MessageContext from '../../../helpers/core/MessageContext';

const { Text } = Typography;

const ExpenseBucketItem = ({ bucket }) => {
  const { t } = useTranslation();
  const { removeBucket } = useContext(ExpenseBucketsContext);
  const { errorMsg } = useContext(MessageContext);

  const [removing, setRemoving] = useState(false);

  const handleRemove = () => {
    setRemoving(true);
    return removeBucket(bucket._id).catch(err => {
      setRemoving(false);
      errorMsg(null, err);
    });
  };

  return (
    <div className="group flex items-center justify-between gap-2 rounded px-2 py-1 hover:bg-black/5">
      <span className="flex min-w-0 items-center gap-2">
        <FontAwesomeIcon icon={faFolder} className="text-primary" />
        <Text ellipsis className="max-w-[140px]">
          {bucket.name}
        </Text>
      </span>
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
        />
      </Popconfirm>
    </div>
  );
};

export default ExpenseBucketItem;
