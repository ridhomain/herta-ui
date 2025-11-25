/**
 * StatusBadge Component
 * Mobile-friendly status indicators using Ant Design
 */

import type { BadgeProps } from 'antd';
import { Badge, Tag } from 'antd';
import { createStyles } from 'antd-style';
import React from 'react';

export type StatusType =
  | 'active'
  | 'autonomous'
  | 'offline'
  | 'vip'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'processing';

interface StatusBadgeProps {
  status: StatusType;
  text?: string;
  dot?: boolean;
  pulse?: boolean;
  size?: 'small' | 'default' | 'large';
  variant?: 'badge' | 'tag';
}

const useStyles = createStyles(({ token, css }) => ({
  badge: css`
    .ant-badge-status-dot {
      width: 6px;
      height: 6px;
    }

    .ant-badge-status-text {
      font-size: ${token.fontSizeSM}px;
      margin-left: 6px;
    }
  `,

  tag: css`
    border-radius: ${token.borderRadiusSM}px;
    font-weight: 500;
    font-size: ${token.fontSizeSM}px;
    padding: 2px 8px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    line-height: 1.5;

    &.size-small {
      font-size: 12px;
      padding: 0px 6px;
    }
  `,

  pulse: css`
    .ant-badge-status-dot {
      animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    @keyframes pulse {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.6;
      }
    }
  `,
}));

const statusConfig: Record<StatusType, { color: string; text: string }> = {
  active: { color: '#8b5cf6', text: 'Active' },
  autonomous: { color: '#6366f1', text: 'Autonomous' },
  offline: { color: '#94a3b8', text: 'Offline' },
  vip: { color: '#f59e0b', text: 'VIP' },
  success: { color: 'success', text: 'Success' },
  warning: { color: 'warning', text: 'Warning' },
  error: { color: 'error', text: 'Error' },
  info: { color: 'processing', text: 'Info' },
  processing: { color: 'processing', text: 'Processing' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  text,
  dot = true,
  pulse = false,
  size = 'default',
  variant = 'badge',
}) => {
  const { styles, cx } = useStyles();
  const config = statusConfig[status];
  const displayText = text || config.text;

  if (variant === 'tag') {
    return (
      <Tag color={config.color} className={cx(styles.tag, `size-${size}`)}>
        {displayText}
      </Tag>
    );
  }

  return (
    <Badge
      status={config.color as BadgeProps['status']}
      text={displayText}
      className={cx(styles.badge, { [styles.pulse]: pulse })}
    />
  );
};

export default StatusBadge;
