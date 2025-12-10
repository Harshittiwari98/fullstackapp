import React from "react";
import { App as AntdApp } from "antd";
import { Refine } from "@refinedev/core";
import { ThemedLayout, ErrorComponent, useNotificationProvider } from "@refinedev/antd";
import routerBindings, { NavigateToResource } from "@refinedev/react-router";
import { Routes, Route, Outlet } from "react-router-dom";
import { ProjectOutlined, TeamOutlined, ContactsOutlined, MailOutlined } from "@ant-design/icons";

import dataProvider from "./dataProvider";
import { ProjectList, ProjectCreate, ProjectEdit } from "./projects";
import { ClientList, ClientCreate, ClientEdit } from "./clients";
import { ContactList } from "./contacts";
import { SubscriberList } from "./subscribers";

import "@refinedev/antd/dist/reset.css";

const AdminRefine = () => {
  return (
    <Refine
      dataProvider={dataProvider}
      notificationProvider={useNotificationProvider}
      routerProvider={routerBindings}
      resources={[
        {
          name: "projects",
          list: "/admin/projects",
          create: "/admin/projects/create",
          edit: "/admin/projects/edit/:id",
          meta: {
            label: "Projects",
            icon: <ProjectOutlined />,
          },
        },
        {
          name: "clients",
          list: "/admin/clients",
          create: "/admin/clients/create",
          edit: "/admin/clients/edit/:id",
          meta: {
            label: "Clients",
            icon: <TeamOutlined />,
          },
        },
        {
          name: "contacts",
          list: "/admin/contacts",
          meta: {
            label: "Contact Messages",
            icon: <ContactsOutlined />,
          },
        },
        {
          name: "subscribers",
          list: "/admin/subscribers",
          meta: {
            label: "Subscribers",
            icon: <MailOutlined />,
          },
        },
      ]}
      options={{
        syncWithLocation: true,
        warnWhenUnsavedChanges: true,
      }}
    >
      <Routes>
        <Route
          element={
            <ThemedLayout>
              <Outlet />
            </ThemedLayout>
          }
        >
          <Route index element={<NavigateToResource resource="projects" />} />
          <Route path="projects">
            <Route index element={<ProjectList />} />
            <Route path="create" element={<ProjectCreate />} />
            <Route path="edit/:id" element={<ProjectEdit />} />
          </Route>
          <Route path="clients">
            <Route index element={<ClientList />} />
            <Route path="create" element={<ClientCreate />} />
            <Route path="edit/:id" element={<ClientEdit />} />
          </Route>
          <Route path="contacts">
            <Route index element={<ContactList />} />
          </Route>
          <Route path="subscribers">
            <Route index element={<SubscriberList />} />
          </Route>
          <Route path="*" element={<ErrorComponent />} />
        </Route>
      </Routes>
    </Refine>
  );
};

const AdminApp = () => {
  return (
    <AntdApp>
      <AdminRefine />
    </AntdApp>
  );
};

export default AdminApp;
