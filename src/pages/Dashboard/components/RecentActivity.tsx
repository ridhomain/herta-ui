/**
 * Dashboard Recent Activity
 * Mobile-first activity timeline
 */

import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  RobotOutlined,
  SyncOutlined,
  ThunderboltOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import { Empty, Space, Timeline, Typography } from 'antd';
import { createStyles } from 'antd-style';
import React from 'react';
import { HertaCard, StatusBadge } from '@/components';

const { Title, Text } = Typography;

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

  timeline: css`
    padding: ${token.paddingSM}px 0;

    .ant-timeline-item {
      padding-bottom: ${token.paddingMD}px;
    }

    .ant-timeline-item-content {
      margin-left: ${token.marginMD}px;

      @media (min-width: 768px) {
        margin-left: ${token.marginLG}px;
      }
    }
  `,

  activityItem: css`
    display: flex;
    flex-direction: column;
    gap: ${token.marginXS}px;
  `,

  activityTitle: css`
    font-size: ${token.fontSize}px;
    font-weight: 500;
    color: ${token.colorText};

    @media (min-width: 768px) {
      font-size: ${token.fontSizeLG}px;
    }
  `,

  activityDescription: css`
    font-size: ${token.fontSizeSM}px;
    color: ${token.colorTextSecondary};

    @media (min-width: 768px) {
      font-size: ${token.fontSize}px;
    }
  `,

  activityTime: css`
    font-size: ${token.fontSizeSM}px;
    color: ${token.colorTextTertiary};
  `,

  activityMeta: css`
    display: flex;
    align-items: center;
    gap: ${token.marginSM}px;
    margin-top: ${token.marginXS}px;
    flex-wrap: wrap;
  `,
}));

interface Activity {
  id: string;
  type: 'success' | 'processing' | 'warning' | 'info';
  icon: React.ReactNode;
  color: string;
  title: string;
  description: string;
  time: string;
  status?: 'active' | 'autonomous' | 'processing' | 'success';
}

const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'success',
    icon: <CheckCircleOutlined />,
    color: '#10b981',
    title: 'Task Completed',
    description: 'Agent #7 completed data analysis',
    time: '2m ago',
    status: 'success',
  },
  {
    id: '2',
    type: 'processing',
    icon: <SyncOutlined spin />,
    color: '#8b5cf6',
    title: 'Context Switch',
    description: 'Agent #3 switching to direct control',
    time: '5m ago',
    status: 'processing',
  },
  {
    id: '3',
    type: 'success',
    icon: <RobotOutlined />,
    color: '#8b5cf6',
    title: 'Agent Activated',
    description: 'Agent #12 initialized successfully',
    time: '15m ago',
    status: 'active',
  },
  {
    id: '4',
    type: 'info',
    icon: <ThunderboltOutlined />,
    color: '#6366f1',
    title: 'Efficiency Milestone',
    description: 'System reached 98.5% efficiency',
    time: '1h ago',
    status: 'success',
  },
  {
    id: '5',
    type: 'warning',
    icon: <WarningOutlined />,
    color: '#f59e0b',
    title: 'Minor Delay',
    description: 'Agent #8 delay resolved',
    time: '3h ago',
    status: 'success',
  },
];

export const RecentActivity: React.FC = () => {
  const { styles } = useStyles();

  return (
    <div className={styles.section}>
      <Title level={4} className={styles.title}>
        Recent Activity
      </Title>

      <HertaCard>
        {mockActivities.length > 0 ? (
          <Timeline
            className={styles.timeline}
            items={mockActivities.map((activity) => ({
              dot: activity.icon,
              color: activity.color,
              children: (
                <div className={styles.activityItem}>
                  <Text className={styles.activityTitle}>{activity.title}</Text>
                  <Text className={styles.activityDescription}>
                    {activity.description}
                  </Text>
                  <div className={styles.activityMeta}>
                    <span className={styles.activityTime}>
                      <ClockCircleOutlined /> {activity.time}
                    </span>
                    {activity.status && (
                      <StatusBadge
                        status={activity.status}
                        variant="tag"
                        size="small"
                      />
                    )}
                  </div>
                </div>
              ),
            }))}
          />
        ) : (
          <Empty
            description="No recent activity"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        )}
      </HertaCard>
    </div>
  );
};

export default RecentActivity;
