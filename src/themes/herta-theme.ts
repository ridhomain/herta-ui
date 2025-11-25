import type { ThemeConfig } from 'antd';
import { HertaDesignTokens } from './herta-tokens';

export const hertaTheme: ThemeConfig = {
  token: {
    // Color System
    colorPrimary: HertaDesignTokens.color.primary[600],
    colorSuccess: HertaDesignTokens.color.success,
    colorWarning: HertaDesignTokens.color.warning,
    colorError: HertaDesignTokens.color.error,
    colorInfo: HertaDesignTokens.color.info,

    // Background Colors
    colorBgLayout: HertaDesignTokens.color.neutral[100],
    colorBgContainer: '#ffffff',
    colorBgElevated: '#ffffff',
    colorBgSpotlight: HertaDesignTokens.color.neutral[200],

    // Text Colors
    colorText: HertaDesignTokens.color.neutral[800],
    colorTextSecondary: HertaDesignTokens.color.neutral[600],
    colorTextTertiary: HertaDesignTokens.color.neutral[500],
    colorTextQuaternary: HertaDesignTokens.color.neutral[400],

    // Border Colors
    colorBorder: HertaDesignTokens.color.neutral[200],
    colorBorderSecondary: HertaDesignTokens.color.neutral[100],

    // Typography
    fontFamily: HertaDesignTokens.typography.fontFamily.base,
    fontSize: parseInt(HertaDesignTokens.typography.fontSize.base, 10),

    // Border Radius
    borderRadius: parseInt(HertaDesignTokens.border.radius.md, 10),
    borderRadiusLG: parseInt(HertaDesignTokens.border.radius.lg, 10),
    borderRadiusSM: parseInt(HertaDesignTokens.border.radius.sm, 10),

    // Spacing
    padding: parseInt(HertaDesignTokens.spacing.md, 10),
    paddingLG: parseInt(HertaDesignTokens.spacing.lg, 10),
    paddingSM: parseInt(HertaDesignTokens.spacing.sm, 10),
    paddingXS: parseInt(HertaDesignTokens.spacing.xs, 10),

    // Shadows
    boxShadow: HertaDesignTokens.shadow.sm,
    boxShadowSecondary: HertaDesignTokens.shadow.md,
    boxShadowTertiary: HertaDesignTokens.shadow.lg,

    // Control Heights
    controlHeight: 40,
    controlHeightLG: 48,
    controlHeightSM: 32,

    // Line Heights
    lineHeight: HertaDesignTokens.typography.lineHeight.normal,
  },

  components: {
    Layout: {
      headerBg: '#ffffff',
      headerHeight: 64,
      headerPadding: `0 ${HertaDesignTokens.spacing.lg}`,
      siderBg: '#ffffff',
      bodyBg: HertaDesignTokens.color.neutral[100],
      footerBg: HertaDesignTokens.color.neutral[100],
      footerPadding: HertaDesignTokens.spacing.lg,
    },
    Menu: {
      itemBg: 'transparent',
      itemColor: HertaDesignTokens.color.neutral[600],
      itemHoverColor: HertaDesignTokens.color.primary[600],
      itemHoverBg: HertaDesignTokens.color.primary[50],
      itemSelectedColor: HertaDesignTokens.color.primary[600],
      itemSelectedBg: HertaDesignTokens.color.primary[100],
      itemActiveBg: HertaDesignTokens.color.primary[200],
      horizontalItemSelectedColor: HertaDesignTokens.color.primary[600],
      iconSize: 18,
      fontSize: 14,
      itemBorderRadius: parseInt(HertaDesignTokens.border.radius.md, 10),
    },
    Card: {
      borderRadiusLG: parseInt(HertaDesignTokens.border.radius.lg, 10),
      paddingLG: parseInt(HertaDesignTokens.spacing.lg, 10),
      boxShadow: HertaDesignTokens.shadow.md,
    },
    Button: {
      borderRadius: parseInt(HertaDesignTokens.border.radius.md, 10),
      controlHeight: 40,
      primaryShadow: HertaDesignTokens.shadow.purple,
    },
    Input: {
      borderRadius: parseInt(HertaDesignTokens.border.radius.md, 10),
      controlHeight: 40,
    },
    Select: {
      borderRadius: parseInt(HertaDesignTokens.border.radius.md, 10),
      controlHeight: 40,
    },
    Table: {
      borderRadius: parseInt(HertaDesignTokens.border.radius.lg, 10),
      headerBg: HertaDesignTokens.color.neutral[100],
      headerColor: HertaDesignTokens.color.neutral[700],
      rowHoverBg: HertaDesignTokens.color.neutral[50],
    },
    Tabs: {
      itemColor: HertaDesignTokens.color.neutral[600],
      itemHoverColor: HertaDesignTokens.color.primary[600],
      itemSelectedColor: HertaDesignTokens.color.primary[600],
      inkBarColor: HertaDesignTokens.color.primary[600],
    },
    Tag: {
      borderRadius: parseInt(HertaDesignTokens.border.radius.sm, 10),
    },
    Alert: {
      borderRadiusLG: parseInt(HertaDesignTokens.border.radius.lg, 10),
    },
    Message: {
      borderRadiusLG: parseInt(HertaDesignTokens.border.radius.lg, 10),
    },
  },
};

// Puppet/Agent status colors
export const statusColors = HertaDesignTokens.color.puppet;

export default hertaTheme;
