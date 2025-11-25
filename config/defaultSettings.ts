import type { ProLayoutProps } from '@ant-design/pro-components';
import { HertaDesignTokens } from '../src/themes/herta-tokens';

/**
 * Herta Puppet System - Layout Settings
 * A modern, side-navigation layout.
 */
const Settings: ProLayoutProps & {
  pwa?: boolean;
  logo?: string;
} = {
  navTheme: 'light',
  colorPrimary: HertaDesignTokens.color.primary[600],
  layout: 'side', // Use a modern sidebar layout
  contentWidth: 'Fluid',
  fixedHeader: true,
  fixSiderbar: true,
  colorWeak: false,
  title: 'Herta',
  pwa: false,
  logo: '/logo.svg', // Assuming you have a logo here
  iconfontUrl: '',

  token: {
    header: {
      colorBgHeader: '#ffffff',
      colorHeaderTitle: HertaDesignTokens.color.neutral[800],
      colorTextMenu: HertaDesignTokens.color.neutral[600],
      colorTextMenuSelected: HertaDesignTokens.color.primary[600],
      heightLayoutHeader: 64,
    },
    sider: {
      colorMenuBackground: '#ffffff',
      colorTextMenu: HertaDesignTokens.color.neutral[600],
      colorTextMenuSelected: HertaDesignTokens.color.primary[600],
      colorBgMenuItemSelected: HertaDesignTokens.color.primary[100],
      colorBgMenuItemHover: HertaDesignTokens.color.primary[50],
    },
    pageContainer: {
      colorBgPageContainer: HertaDesignTokens.color.neutral[100],
      paddingBlockPageContainerContent: parseInt(
        HertaDesignTokens.spacing.lg,
        10,
      ),
      paddingInlinePageContainerContent: parseInt(
        HertaDesignTokens.spacing.lg,
        10,
      ),
    },
  },
};

export default Settings;
