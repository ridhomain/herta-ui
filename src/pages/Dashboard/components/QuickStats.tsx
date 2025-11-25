/**
 * Dashboard Quick Stats
 * Mobile-first overview statistics
 */

import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  RobotOutlined,
  SyncOutlined,
  ThunderboltOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { Col, Row } from 'antd';
import { createStyles } from 'antd-style';
import React from 'react';
import { StatCard } from '@/components';

const useStyles = createStyles(({ token, css }) => ({
  section: css`
    margin-bottom: ${token.marginLG}px;

    @media (min-width: 768px) {
      margin-bottom: ${token.marginXL}px;
    }
  `,
}));

export const QuickStats: React.FC = () => {
  const { styles } = useStyles();

  return (
    <div className={styles.section}>
      <Row gutter={[12, 12]}>
        <Col xs={12} sm={12} md={8} lg={6}>
          <StatCard
            title="Active"
            value={12}
            icon={<RobotOutlined />}
            color="primary"
            trend={{
              value: 8.5,
              isPositive: true,
            }}
            description="agents"
          />
        </Col>

        <Col xs={12} sm={12} md={8} lg={6}>
          <StatCard
            title="Tasks"
            value="1.2k"
            icon={<CheckCircleOutlined />}
            color="success"
            trend={{
              value: 12.3,
              isPositive: true,
            }}
            description="completed"
          />
        </Col>

        <Col xs={12} sm={12} md={8} lg={6}>
          <StatCard
            title="Context"
            value={856}
            icon={<SyncOutlined />}
            color="default"
            trend={{
              value: 3.2,
              isPositive: false,
            }}
            description="switches"
          />
        </Col>

        <Col xs={12} sm={12} md={8} lg={6}>
          <StatCard
            title="Efficiency"
            value="98%"
            icon={<ThunderboltOutlined />}
            color="warning"
            trend={{
              value: 2.1,
              isPositive: true,
            }}
            description="rate"
          />
        </Col>

        <Col xs={12} sm={12} md={8}>
          <StatCard
            title="Response"
            value="1.2s"
            icon={<ClockCircleOutlined />}
            color="primary"
            description="avg time"
          />
        </Col>

        <Col xs={12} sm={12} md={8}>
          <StatCard
            title="Success"
            value="99%"
            icon={<TrophyOutlined />}
            color="success"
            description="completion"
          />
        </Col>

        <Col xs={12} sm={12} md={8}>
          <StatCard
            title="Projects"
            value={24}
            icon={<RobotOutlined />}
            color="default"
            description="in progress"
          />
        </Col>
      </Row>
    </div>
  );
};

export default QuickStats;
