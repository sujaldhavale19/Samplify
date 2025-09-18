import React, { useState, useEffect } from 'react';
import { Modal, Form, Input, Button } from 'antd';
import './index.css';

const EditUserModal = ({ visible, userData, onCancel, onSave }) => {
  const [form] = Form.useForm();
  const [user, setUser] = useState(userData);

  useEffect(() => {
    setUser(userData);
    form.setFieldsValue(userData);
  }, [userData, form]);

  const handleOk = () => {
    form.validateFields().then((values) => {
      const updatedUser = { ...user, ...values };
      onSave(updatedUser);
    });
  };

  return (
    <Modal
      className="edit-user-modal"
      title="Edit User"
      open={visible}
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          Cancel
        </Button>,
        <Button key="save" type="primary" onClick={handleOk}>
          Save
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: 'Please enter a name' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, message: 'Please enter an email' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="phone"
          label="Phone"
          rules={[{ required: true, message: 'Please enter a phone number' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name={['company', 'name']}
          label="Company"
          rules={[{ required: true, message: 'Please enter a company' }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditUserModal;
