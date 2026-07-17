import { Button, Popconfirm, Table, Tag, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen, faTrashAlt } from '@fortawesome/free-solid-svg-icons';
import dayjs from 'dayjs';

const { Text } = Typography;

const EntriesTable = ({ entries, onEdit, onRemove }) => {
  const { t } = useTranslation();

  const columns = [
    {
      title: t('entries.type'),
      dataIndex: 'type',
      width: 110,
      render: type => <Tag color={type === 'income' ? 'green' : 'red'}>{t(`entries.${type}`)}</Tag>
    },
    {
      title: t('entries.entryTitle'),
      dataIndex: 'title',
      render: (title, record) => (
        <div>
          <div>{title || '-'}</div>
          {record.description && (
            <Text type="secondary" className="text-xs">
              {record.description}
            </Text>
          )}
        </div>
      )
    },
    {
      title: t('entries.amount'),
      dataIndex: 'amount',
      width: 130,
      align: 'right',
      render: (amount, record) => (
        <Text className={record.type === 'income' ? 'text-green-600' : 'text-red-600'}>
          {record.type === 'income' ? '+' : '-'}
          {Number(amount).toFixed(2)}
        </Text>
      )
    },
    {
      title: t('entries.date'),
      dataIndex: 'date',
      width: 120,
      render: date => (date ? dayjs(date).format('DD/MM/YYYY') : '-')
    },
    {
      key: 'actions',
      width: 90,
      align: 'right',
      render: (_, record) => (
        <span className="flex justify-end">
          <Button type="text" size="small" icon={<FontAwesomeIcon icon={faPen} />} onClick={() => onEdit(record)} />
          <Popconfirm
            placement="left"
            title={t('common.sureToDelete')}
            onConfirm={() => onRemove(record)}
            okText={t('common.yes')}
            cancelText={t('common.no')}
          >
            <Button type="text" size="small" icon={<FontAwesomeIcon icon={faTrashAlt} />} />
          </Popconfirm>
        </span>
      )
    }
  ];

  return (
    <Table
      rowKey="_id"
      columns={columns}
      dataSource={entries}
      pagination={false}
      locale={{ emptyText: t('entries.empty') }}
    />
  );
};

export default EntriesTable;
