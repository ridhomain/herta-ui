/**
 * HertaCard Component
 * Wrapper around Ant Design Card with Herta styling presets
 */

import type { CardProps } from 'antd';
import { Card } from 'antd';
import { createStyles } from 'antd-style';
import React from 'react';

interface HertaCardProps extends CardProps {
  glass?: boolean;
  gradient?: boolean;
}

const useStyles = createStyles(({ token, css }) => ({
  card: css`
    border-radius: ${token.borderRadiusLG}px;
    box-shadow: ${token.boxShadowSecondary};
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    &.hoverable:hover {
      transform: translateY(-4px);
      box-shadow:
        0 10px 15px -3px rgba(0, 0, 0, 0.1),
        0 4px 6px -2px rgba(0, 0, 0, 0.05);
      border-color: ${token.colorPrimary};
    }
  `,
  glass: css`
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.3);

    &:hover {
      background: rgba(255, 255, 255, 0.9);
    }
  `,
  gradient: css`
    background: linear-gradient(
      135deg,
      ${token.colorBgContainer} 0%,
      ${token.colorBgLayout} 100%
    );
    border: 1px solid ${token.colorBorder};
  `,
}));

export const HertaCard: React.FC<HertaCardProps> = ({
  glass = false,
  gradient = false,
  className,
  ...props
}) => {
  const { styles, cx } = useStyles();

  const cardClassName = cx(
    styles.card,
    {
      [styles.glass]: glass,
      [styles.gradient]: gradient,
    },
    className,
  );

  return <Card className={cardClassName} {...props} />;
};

export default HertaCard;
