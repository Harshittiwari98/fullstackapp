import React from "react";
import { List, useTable } from "@refinedev/antd";
import { Table } from "antd";

export const SubscriberList = () => {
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
        <Table.Column dataIndex="email" title="Email" />
        <Table.Column 
            dataIndex="subscribedAt" 
            title="Subscribed Date" 
            render={(value) => value ? new Date(value).toLocaleString() : '-'}
        />
      </Table>
    </List>
  );
};
