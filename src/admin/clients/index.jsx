import React from "react";
import { List, Create, Edit, useForm, useTable } from "@refinedev/antd";
import { Table, Space, Form, Input, Upload, Button, Image } from "antd";
import { EditButton, DeleteButton } from "@refinedev/antd";
import { UploadOutlined } from "@ant-design/icons";

export const ClientList = () => {
  const { tableProps } = useTable();

  return (
    <List>
      <Table 
        {...tableProps} 
        rowKey="id"
        pagination={
          tableProps.pagination
            ? {
                ...Object.fromEntries(
                  Object.entries(tableProps.pagination).filter(([key]) => key !== 'position')
                ),
                placement: tableProps.pagination.position || tableProps.pagination.placement || 'bottomRight',
              }
            : undefined
        }
      >
        <Table.Column
          dataIndex="image"
          title="Image"
          render={(value) => (
            <Image width={50} src={value} alt="Client" fallback="https://via.placeholder.com/50" />
          )}
        />
        <Table.Column dataIndex="name" title="Name" />
        <Table.Column dataIndex="designation" title="Designation" />
        <Table.Column dataIndex="description" title="Description" />
        <Table.Column
          title="Actions"
          dataIndex="actions"
          render={(_, record) => (
            <Space>
              <EditButton hideText size="small" recordItemId={record.id} />
              <DeleteButton hideText size="small" recordItemId={record.id} />
            </Space>
          )}
        />
      </Table>
    </List>
  );
};

export const ClientCreate = () => {
  const { formProps, saveButtonProps } = useForm();

  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  return (
    <Create saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Designation"
          name="designation"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Description"
          name="description"
          rules={[{ required: true }]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>
        <Form.Item
            label="Image"
            name="image"
            valuePropName="fileList"
            getValueFromEvent={normFile}
        >
            <Upload listType="picture" beforeUpload={() => false} maxCount={1}>
                <Button icon={<UploadOutlined />}>Click to upload</Button>
            </Upload>
        </Form.Item>
      </Form>
    </Create>
  );
};

export const ClientEdit = () => {
  const { formProps, saveButtonProps, queryResult } = useForm();
  const clientData = queryResult?.data?.data;

  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  return (
    <Edit saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Designation"
          name="designation"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Description"
          name="description"
          rules={[{ required: true }]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>

        {clientData?.image && typeof clientData.image === 'string' && (
             <div style={{ marginBottom: 16 }}>
                 <Image width={100} src={clientData.image} />
             </div>
        )}

        <Form.Item
            label="Image (Upload to replace)"
            name="image"
            valuePropName="fileList"
            getValueFromEvent={normFile}
        >
            <Upload listType="picture" beforeUpload={() => false} maxCount={1}>
                <Button icon={<UploadOutlined />}>Click to upload</Button>
            </Upload>
        </Form.Item>
      </Form>
    </Edit>
  );
};
