/**
 * App Wrapper Component
 * Wraps the entire app with Ant Design ConfigProvider and Herta theme
 */

import { ConfigProvider } from 'antd';
import React from 'react';
import { hertaTheme } from './themes/herta-theme';

interface AppWrapperProps {
  children: React.ReactNode;
}

export const AppWrapper: React.FC<AppWrapperProps> = ({ children }) => {
  return <ConfigProvider theme={hertaTheme}>{children}</ConfigProvider>;
};

export default AppWrapper;
