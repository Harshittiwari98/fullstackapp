import React from "react";
import { List, useTable } from "@refinedev/antd";
import { Table } from "antd";

export const ContactList = () => {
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
        <Table.Column dataIndex="fullName" title="Full Name" />
        <Table.Column dataIndex="email" title="Email" />
        <Table.Column dataIndex="mobile" title="Mobile" />
        <Table.Column dataIndex="city" title="City" />
        <Table.Column 
            dataIndex="createdAt" 
            title="Created At" 
            render={(value) => value ? new Date(value).toLocaleString() : '-'}
        />
      </Table>
    </List>
  );
};
