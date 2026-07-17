import { useEffect, useState } from 'react';
import { DatePicker, Form, Input, InputNumber, Modal, Segmented } from 'antd';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';

const EntryModal = ({ open, entry = null, onSubmit, onCancel }) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;

    if (entry) {
      form.setFieldsValue({
        type: entry.type,
        title: entry.title,
        amount: entry.amount,
        description: entry.description,
        date: entry.date ? dayjs(entry.date) : null
      });
    } else {
      form.resetFields();
    }
  }, [open, entry, form]);

  const handleOk = () =>
    form.validateFields().then(values => {
      const payload = {
        type: values.type,
        amount: values.amount,
        ...(values.title ? { title: values.title } : {}),
        ...(values.description ? { description: values.description } : {}),
        ...(values.date ? { date: values.date.toISOString() } : {})
      };

      setSaving(true);
      return onSubmit(payload).finally(() => setSaving(false));
    });

  return (
    <Modal
      open={open}
      title={entry ? t('entries.editEntry') : t('entries.addEntry')}
      okText={t('common.save')}
      cancelText={t('common.cancel')}
      confirmLoading={saving}
      onOk={handleOk}
      onCancel={onCancel}
      destroyOnClose
    >
      <Form form={form} layout="vertical" initialValues={{ type: 'expense' }}>
        <Form.Item
          name="type"
          label={t('entries.type')}
          rules={[{ required: true, message: t('validation.required') }]}
        >
          <Segmented
            options={[
              { label: t('entries.expense'), value: 'expense' },
              { label: t('entries.income'), value: 'income' }
            ]}
          />
        </Form.Item>
        <Form.Item name="title" label={t('entries.entryTitle')}>
          <Input maxLength={100} />
        </Form.Item>
        <Form.Item
          name="amount"
          label={t('entries.amount')}
          rules={[{ required: true, message: t('validation.required') }]}
        >
          <InputNumber min={0} step={0.01} className="w-full" />
        </Form.Item>
        <Form.Item name="date" label={t('entries.date')}>
          <DatePicker className="w-full" />
        </Form.Item>
        <Form.Item name="description" label={t('entries.description')}>
          <Input.TextArea rows={2} maxLength={500} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EntryModal;
