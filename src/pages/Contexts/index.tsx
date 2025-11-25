/**
 * Contexts Page
 * Mobile-first read-only interface for Master Contexts
 */

import {
  AimOutlined,
  BulbOutlined,
  ClockCircleOutlined,
  HeartOutlined,
  LockOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import type { TabsProps } from 'antd';
import {
  Alert,
  Card,
  Empty,
  List,
  Skeleton,
  Space,
  Tabs,
  Tag,
  Typography,
} from 'antd';
import { createStyles } from 'antd-style';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import React, { useEffect, useState } from 'react';
import type { ContextType, MasterContext } from '@/services/contexts';
import { getHealth, listContexts } from '@/services/contexts';

dayjs.extend(relativeTime);

const { Paragraph, Text } = Typography;

const useStyles = createStyles(({ token, css }) => ({
  pageContainer: css`
    .ant-pro-page-container-children-content {
      padding-block: 16px;
      padding-inline: 16px;

      @media (min-width: 768px) {
        padding-block: 20px;
        padding-inline: 20px;
      }
    }
  `,

  listItem: css`
    background: ${token.colorBgContainer};
    border-radius: ${token.borderRadiusLG}px;
    padding: ${token.paddingMD}px;
    margin-bottom: ${token.marginSM}px;
    border: 1px solid ${token.colorBorder};
    transition: all 0.3s;

    &:hover {
      border-color: ${token.colorPrimary};
      box-shadow: ${token.boxShadowSecondary};
    }

    @media (min-width: 768px) {
      padding: ${token.paddingLG}px;
      margin-bottom: ${token.marginMD}px;
    }
  `,

  priorityBadgeLow: css`
    background: ${token.colorSuccess}15;
    color: ${token.colorSuccess};
    border: 1px solid ${token.colorSuccess}30;
    padding: 2px 8px;
    border-radius: ${token.borderRadiusSM}px;
    font-weight: 600;
    font-size: ${token.fontSizeSM}px;
  `,

  priorityBadgeMedium: css`
    background: ${token.colorWarning}15;
    color: ${token.colorWarning};
    border: 1px solid ${token.colorWarning}30;
    padding: 2px 8px;
    border-radius: ${token.borderRadiusSM}px;
    font-weight: 600;
    font-size: ${token.fontSizeSM}px;
  `,

  priorityBadgeHigh: css`
    background: ${token.colorError}15;
    color: ${token.colorError};
    border: 1px solid ${token.colorError}30;
    padding: 2px 8px;
    border-radius: ${token.borderRadiusSM}px;
    font-weight: 600;
    font-size: ${token.fontSizeSM}px;
  `,

  meta: css`
    display: flex;
    align-items: center;
    gap: ${token.marginSM}px;
    margin-top: ${token.marginSM}px;
    flex-wrap: wrap;

    @media (min-width: 768px) {
      gap: ${token.marginMD}px;
    }
  `,

  metaItem: css`
    display: flex;
    align-items: center;
    gap: ${token.marginXS}px;
    font-size: ${token.fontSizeSM}px;
    color: ${token.colorTextSecondary};
  `,

  tabs: css`
    .ant-tabs-nav {
      margin-bottom: 16px;

      @media (min-width: 768px) {
        margin-bottom: 24px;
      }
    }

    .ant-tabs-tab {
      font-size: ${token.fontSizeSM}px;
      padding: 8px 12px;

      @media (min-width: 768px) {
        font-size: ${token.fontSize}px;
        padding: 12px 16px;
      }
    }
  `,
}));

const contextTypeConfig: Record<
  ContextType,
  { icon: React.ReactNode; color: string; label: string }
> = {
  goal: { icon: <AimOutlined />, color: '#8b5cf6', label: 'Goals' },
  constraint: {
    icon: <LockOutlined />,
    color: '#ef4444',
    label: 'Constraints',
  },
  preference: {
    icon: <HeartOutlined />,
    color: '#f59e0b',
    label: 'Preferences',
  },
  focus: { icon: <BulbOutlined />, color: '#6366f1', label: 'Focus' },
};

export default function ContextsPage() {
  const { styles } = useStyles();
  const [activeTab, setActiveTab] = useState<ContextType>('goal');
  const [contexts, setContexts] = useState<MasterContext[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiHealth, setApiHealth] = useState<boolean>(false);

  useEffect(() => {
    checkApiHealth();
  }, []);

  useEffect(() => {
    fetchContexts(activeTab);
  }, [activeTab]);

  const checkApiHealth = async () => {
    try {
      const response = await getHealth();
      setApiHealth(response.success);
    } catch (err) {
      setApiHealth(false);
      console.error('API health check failed:', err);
    }
  };

  const fetchContexts = async (type: ContextType) => {
    setLoading(true);
    setError(null);
    try {
      const response = await listContexts({
        context_type: type,
        active: true,
        limit: 50,
      });

      if (response.success) {
        setContexts(response.data);
      } else {
        setError(response.error?.message || 'Failed to fetch contexts');
      }
    } catch (err) {
      setError('Unable to connect to API');
      console.error('Failed to fetch contexts:', err);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityLabel = (priority: number) => {
    if (priority <= 3) return 'Low';
    if (priority <= 7) return 'Medium';
    return 'High';
  };

  const getPriorityClass = (priority: number) => {
    if (priority <= 3) return styles.priorityBadgeLow;
    if (priority <= 7) return styles.priorityBadgeMedium;
    return styles.priorityBadgeHigh;
  };

  const tabItems: TabsProps['items'] = Object.entries(contextTypeConfig).map(
    ([key, config]) => ({
      key,
      label: (
        <Space size="small">
          {config.icon}
          <span>{config.label}</span>
        </Space>
      ),
    }),
  );

  return (
    <PageContainer
      header={{
        title: 'Master Contexts',
        subTitle: 'View your goals, constraints, preferences, and focus',
      }}
      className={styles.pageContainer}
    >
      {!apiHealth && (
        <Alert
          message="API Offline"
          description="Backend API at http://localhost:8080 is not available. This is a read-only interface."
          type="warning"
          showIcon
          closable
          style={{ marginBottom: 16 }}
        />
      )}

      <Card>
        <Tabs
          activeKey={activeTab}
          items={tabItems}
          onChange={(key) => setActiveTab(key as ContextType)}
          className={styles.tabs}
        />

        <div>
          {loading ? (
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              <Skeleton active />
              <Skeleton active />
            </Space>
          ) : error ? (
            <Alert message="Error" description={error} type="error" showIcon />
          ) : contexts.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <Space direction="vertical" size="small">
                  <Text type="secondary">
                    No {contextTypeConfig[activeTab].label.toLowerCase()} found
                  </Text>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Read-only interface. Use API to create.
                  </Text>
                </Space>
              }
            />
          ) : (
            <List
              dataSource={contexts}
              renderItem={(context) => (
                <div className={styles.listItem}>
                  <Space
                    direction="vertical"
                    style={{ width: '100%' }}
                    size="small"
                  >
                    <Space size="small" wrap>
                      <Tag color={contextTypeConfig[activeTab].color}>
                        {contextTypeConfig[activeTab].icon}
                        <span style={{ marginLeft: 4 }}>
                          {contextTypeConfig[activeTab].label}
                        </span>
                      </Tag>
                      <span className={getPriorityClass(context.priority)}>
                        P{context.priority} {getPriorityLabel(context.priority)}
                      </span>
                      {context.active && <Tag color="success">Active</Tag>}
                    </Space>

                    <Paragraph
                      style={{
                        fontSize: 15,
                        marginBottom: 4,
                        marginTop: 4,
                      }}
                    >
                      {context.content}
                    </Paragraph>

                    <div className={styles.meta}>
                      <span className={styles.metaItem}>
                        <ClockCircleOutlined />
                        {dayjs(context.created_at).fromNow()}
                      </span>
                      {context.metadata &&
                        Object.keys(context.metadata).length > 0 &&
                        Object.entries(context.metadata)
                          .slice(0, 2)
                          .map(([key, value]) => (
                            <Tag key={key} style={{ fontSize: 12 }}>
                              {key}: {String(value)}
                            </Tag>
                          ))}
                    </div>
                  </Space>
                </div>
              )}
            />
          )}
        </div>
      </Card>

      <Alert
        message="Read-Only"
        description="Use API at http://localhost:8080/swagger for CRUD operations"
        type="info"
        showIcon
        style={{ marginTop: 16 }}
      />
    </PageContainer>
  );
}
