/**
 * ThemeToggle Component
 * Dark/Light mode switcher with smooth transitions
 */

import { BulbFilled, BulbOutlined } from '@ant-design/icons';
import { Switch } from 'antd';
import { createStyles } from 'antd-style';
import React from 'react';
import { HertaAnimations } from '@/themes/animations';
import { HertaDesignTokens } from '@/themes/herta-tokens';

interface ThemeToggleProps {
  isDark: boolean;
  onChange: (checked: boolean) => void;
}

const useStyles = createStyles(({ token, css }) => {
  const { color, spacing } = HertaDesignTokens;

  return {
    container: css`
      display: flex;
      align-items: center;
      gap: ${spacing.sm}px;
      padding: 4px;
      border-radius: 8px;
      transition: ${HertaAnimations.transition.all};

      &:hover {
        background: ${color.neutral[100]};
      }
    `,

    icon: css`
      font-size: 16px;
      color: ${color.neutral[600]};
      transition: ${HertaAnimations.transition.colors};

      &.active {
        color: ${color.accent[500]};
      }
    `,

    switch: css`
      .ant-switch-checked {
        background: ${color.primary[600]} !important;
      }
    `,
  };
});

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  isDark,
  onChange,
}) => {
  const { styles, cx } = useStyles();

  return (
    <div className={styles.container}>
      <BulbOutlined className={cx(styles.icon, { active: !isDark })} />
      <Switch
        className={styles.switch}
        checked={isDark}
        onChange={onChange}
        size="small"
      />
      <BulbFilled className={cx(styles.icon, { active: isDark })} />
    </div>
  );
};

export default ThemeToggle;
