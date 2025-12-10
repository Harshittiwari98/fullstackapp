import React from "react";
import { List, Create, Edit, useForm, useTable, EditButton, DeleteButton } from "@refinedev/antd";
import { Table, Space, Form, Input, Upload, Button, Image } from "antd";
import { UploadOutlined } from "@ant-design/icons";

export const ProjectList = () => {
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
            <Image width={100} src={value} alt="Project" fallback="https://via.placeholder.com/100" />
          )}
        />
        <Table.Column dataIndex="name" title="Name" />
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

export const ProjectCreate = () => {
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
          rules={[
            {
              required: true,
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Description"
          name="description"
          rules={[
            {
              required: true,
            },
          ]}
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

export const ProjectEdit = () => {
  const { formProps, saveButtonProps, queryResult } = useForm();
  const projectData = queryResult?.data?.data;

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
          rules={[
            {
              required: true,
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Description"
          name="description"
          rules={[
            {
              required: true,
            },
          ]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>
        
        {projectData?.image && typeof projectData.image === 'string' && (
             <div style={{ marginBottom: 16 }}>
                 <Image width={200} src={projectData.image} />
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
