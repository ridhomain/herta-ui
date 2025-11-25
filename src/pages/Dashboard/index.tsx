/**
 * Dashboard Page
 * Mobile-first main dashboard
 */

import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Col, Row } from 'antd';
import { createStyles } from 'antd-style';
import React from 'react';
import HeroSection from './components/HeroSection';
import QuickActions from './components/QuickActions';
import QuickStats from './components/QuickStats';
import RecentActivity from './components/RecentActivity';

const useStyles = createStyles(({ token, css }) => ({
  pageContainer: css`
    .ant-pro-page-container-children-content {
      padding-block: 16px;
      padding-inline: 16px;

      @media (min-width: 768px) {
        padding-block: 20px;
        padding-inline: 20px;
      }

      @media (min-width: 1024px) {
        padding-block: 24px;
        padding-inline: 24px;
      }
    }
  `,

  content: css`
    max-width: 100%;
    margin: 0 auto;

    @media (min-width: 1280px) {
      max-width: 1280px;
    }
  `,
}));

const Dashboard: React.FC = () => {
  const { styles } = useStyles();
  const { initialState } = useModel('@@initialState');

  const userName = initialState?.currentUser?.name || 'The Herta';

  return (
    <PageContainer
      header={{
        title: null,
        breadcrumb: {},
      }}
      className={styles.pageContainer}
    >
      <div className={styles.content}>
        <HeroSection userName={userName} />

        <QuickStats />

        <Row gutter={[16, 16]}>
          <Col xs={24} lg={14}>
            <RecentActivity />
          </Col>

          <Col xs={24} lg={10}>
            <QuickActions />
          </Col>
        </Row>
      </div>
    </PageContainer>
  );
};

export default Dashboard;
