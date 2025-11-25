/**
 * Dashboard Quick Actions
 * Mobile-first action buttons
 */

import {
  DashboardOutlined,
  PlusOutlined,
  RobotOutlined,
  SettingOutlined,
  SyncOutlined,
  TeamOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { Button, Card, Col, Row, Space, Typography } from 'antd';
import { createStyles } from 'antd-style';
import React from 'react';
import { HertaCard } from '@/components';

const { Title } = Typography;

const useStyles = createStyles(({ token, css }) => ({
  section: css`
    margin-bottom: ${token.marginLG}px;

    @media (min-width: 768px) {
      margin-bottom: ${token.marginXL}px;
    }
  `,

  title: css`
    font-size: ${token.fontSizeLG}px;
    font-weight: 600;
    margin-bottom: ${token.marginMD}px;
    color: ${token.colorText};

    @media (min-width: 768px) {
      font-size: ${token.fontSizeHeading4}px;
      margin-bottom: ${token.marginLG}px;
    }
  `,

  primaryActions: css`
    display: flex;
    flex-direction: column;
    gap: ${token.marginSM}px;
    margin-bottom: ${token.marginMD}px;

    @media (min-width: 768px) {
      flex-direction: row;
      gap: ${token.marginMD}px;
      margin-bottom: ${token.marginLG}px;
    }
  `,

  primaryButton: css`
    width: 100%;
    height: 44px;
    font-weight: 500;

    @media (min-width: 768px) {
      width: auto;
      height: 40px;
    }
  `,

  actionCard: css`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${token.marginSM}px;
    padding: ${token.paddingMD}px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border-radius: ${token.borderRadiusLG}px;
    border: 1px solid ${token.colorBorder};
    background: ${token.colorBgContainer};
    height: 100%;
    min-height: 100px;

    &:hover {
      border-color: ${token.colorPrimary};
      background: ${token.colorBgSpotlight};
      transform: translateY(-2px);
    }

    &:active {
      transform: translateY(0);
    }

    @media (min-width: 768px) {
      padding: ${token.paddingLG}px;
      min-height: 120px;
    }
  `,

  actionIcon: css`
    font-size: 24px;
    color: ${token.colorPrimary};

    @media (min-width: 768px) {
      font-size: 28px;
    }
  `,

  actionTitle: css`
    font-size: ${token.fontSizeSM}px;
    font-weight: 600;
    color: ${token.colorText};
    margin: 0;

    @media (min-width: 768px) {
      font-size: ${token.fontSize}px;
    }
  `,

  actionDescription: css`
    font-size: ${token.fontSizeSM}px;
    color: ${token.colorTextSecondary};
    margin: 0;
    display: none;

    @media (min-width: 768px) {
      display: block;
    }
  `,
}));

export const QuickActions: React.FC = () => {
  const { styles, theme } = useStyles();

  const handleAction = (action: string) => {
    console.log('Action:', action);
    // TODO: Implement actual actions
  };

  return (
    <div className={styles.section}>
      <Title level={4} className={styles.title}>
        Quick Actions
      </Title>

      <div className={styles.primaryActions}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          className={styles.primaryButton}
          onClick={() => handleAction('create')}
        >
          Create New
        </Button>

        <Button
          icon={<SyncOutlined />}
          className={styles.primaryButton}
          onClick={() => handleAction('sync-all')}
        >
          Sync All
        </Button>

        <Button
          icon={<SettingOutlined />}
          className={styles.primaryButton}
          onClick={() => handleAction('settings')}
        >
          Settings
        </Button>
      </div>

      <Row gutter={[8, 8]}>
        <Col xs={12} sm={12} md={12} lg={12}>
          <div
            className={styles.actionCard}
            onClick={() => handleAction('agents')}
          >
            <RobotOutlined className={styles.actionIcon} />
            <div className={styles.actionTitle}>Agents</div>
            <div className={styles.actionDescription}>Manage all agents</div>
          </div>
        </Col>

        <Col xs={12} sm={12} md={12} lg={12}>
          <div
            className={styles.actionCard}
            onClick={() => handleAction('tasks')}
          >
            <ThunderboltOutlined
              className={styles.actionIcon}
              style={{ color: theme.colorWarning }}
            />
            <div className={styles.actionTitle}>Tasks</div>
            <div className={styles.actionDescription}>View task queue</div>
          </div>
        </Col>

        <Col xs={12} sm={12} md={12} lg={12}>
          <div
            className={styles.actionCard}
            onClick={() => handleAction('analytics')}
          >
            <DashboardOutlined
              className={styles.actionIcon}
              style={{ color: theme.colorInfo }}
            />
            <div className={styles.actionTitle}>Analytics</div>
            <div className={styles.actionDescription}>Performance metrics</div>
          </div>
        </Col>

        <Col xs={12} sm={12} md={12} lg={12}>
          <div
            className={styles.actionCard}
            onClick={() => handleAction('team')}
          >
            <TeamOutlined
              className={styles.actionIcon}
              style={{ color: theme.colorSuccess }}
            />
            <div className={styles.actionTitle}>Team</div>
            <div className={styles.actionDescription}>Manage members</div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default QuickActions;
