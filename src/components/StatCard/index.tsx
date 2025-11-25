/**
 * StatCard Component
 * Mobile-first statistics card using Ant Design
 */

import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons';
import type { StatisticProps } from 'antd';
import { Card, Skeleton, Statistic } from 'antd';
import { createStyles } from 'antd-style';
import React from 'react';

interface StatCardProps extends Omit<StatisticProps, 'title'> {
  title: React.ReactNode;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  description?: string;
  color?: 'primary' | 'success' | 'warning' | 'error' | 'default';
  loading?: boolean;
}

const useStyles = createStyles(({ token, css }) => ({
  card: css`
    border-radius: ${token.borderRadiusLG}px;
    border: 1px solid ${token.colorBorder};
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    &:hover {
      border-color: ${token.colorPrimary};
      box-shadow: ${token.boxShadowSecondary};
    }

    .ant-card-body {
      padding: 16px;

      @media (min-width: 768px) {
        padding: 20px;
      }
    }
  `,

  content: css`
    display: flex;
    flex-direction: column;
    gap: 8px;

    @media (min-width: 768px) {
      gap: 12px;
    }
  `,

  header: css`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
  `,

  statistic: css`
    flex: 1;

    .ant-statistic-title {
      font-size: ${token.fontSizeSM}px;
      color: ${token.colorTextSecondary};
      margin-bottom: 4px;

      @media (min-width: 768px) {
        font-size: ${token.fontSize}px;
        margin-bottom: 8px;
      }
    }

    .ant-statistic-content {
      font-size: 20px;
      font-weight: 700;

      @media (min-width: 768px) {
        font-size: 28px;
      }
    }
  `,

  iconWrapperPrimary: css`
    width: 40px;
    height: 40px;
    border-radius: ${token.borderRadiusLG}px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    background: ${token.colorPrimary}15;
    color: ${token.colorPrimary};
    flex-shrink: 0;

    @media (min-width: 768px) {
      width: 48px;
      height: 48px;
      font-size: 22px;
    }
  `,

  iconWrapperSuccess: css`
    width: 40px;
    height: 40px;
    border-radius: ${token.borderRadiusLG}px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    background: ${token.colorSuccess}15;
    color: ${token.colorSuccess};
    flex-shrink: 0;

    @media (min-width: 768px) {
      width: 48px;
      height: 48px;
      font-size: 22px;
    }
  `,

  iconWrapperWarning: css`
    width: 40px;
    height: 40px;
    border-radius: ${token.borderRadiusLG}px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    background: ${token.colorWarning}15;
    color: ${token.colorWarning};
    flex-shrink: 0;

    @media (min-width: 768px) {
      width: 48px;
      height: 48px;
      font-size: 22px;
    }
  `,

  iconWrapperError: css`
    width: 40px;
    height: 40px;
    border-radius: ${token.borderRadiusLG}px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    background: ${token.colorError}15;
    color: ${token.colorError};
    flex-shrink: 0;

    @media (min-width: 768px) {
      width: 48px;
      height: 48px;
      font-size: 22px;
    }
  `,

  iconWrapperDefault: css`
    width: 40px;
    height: 40px;
    border-radius: ${token.borderRadiusLG}px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    background: ${token.colorTextSecondary}15;
    color: ${token.colorTextSecondary};
    flex-shrink: 0;

    @media (min-width: 768px) {
      width: 48px;
      height: 48px;
      font-size: 22px;
    }
  `,

  footer: css`
    display: flex;
    align-items: center;
    gap: 6px;

    @media (min-width: 768px) {
      gap: 8px;
    }
  `,

  trendPositive: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: ${token.fontSizeSM}px;
    font-weight: 600;
    color: ${token.colorSuccess};
  `,

  trendNegative: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: ${token.fontSizeSM}px;
    font-weight: 600;
    color: ${token.colorError};
  `,

  description: css`
    font-size: ${token.fontSizeSM}px;
    color: ${token.colorTextTertiary};
  `,
}));

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  trend,
  description,
  color = 'primary',
  loading = false,
  ...statisticProps
}) => {
  const { styles, theme } = useStyles();

  const iconWrapperClass = {
    primary: styles.iconWrapperPrimary,
    success: styles.iconWrapperSuccess,
    warning: styles.iconWrapperWarning,
    error: styles.iconWrapperError,
    default: styles.iconWrapperDefault,
  }[color];

  if (loading) {
    return (
      <Card className={styles.card} bordered={false}>
        <Skeleton active paragraph={{ rows: 1 }} />
      </Card>
    );
  }

  return (
    <Card className={styles.card} bordered={false}>
      <div className={styles.content}>
        <div className={styles.header}>
          <Statistic
            className={styles.statistic}
            title={title}
            value={value}
            valueStyle={{
              color: theme.colorText,
            }}
            {...statisticProps}
          />
          {icon && <div className={iconWrapperClass}>{icon}</div>}
        </div>

        {(trend || description) && (
          <div className={styles.footer}>
            {trend && (
              <span
                className={
                  trend.isPositive ? styles.trendPositive : styles.trendNegative
                }
              >
                {trend.isPositive ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                {Math.abs(trend.value)}%
              </span>
            )}
            {description && (
              <span className={styles.description}>{description}</span>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatCard;
