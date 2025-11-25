/**
 * Dashboard Hero Section
 * Mobile-first welcome banner
 */

import { RobotOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { Space, Typography } from 'antd';
import { createStyles } from 'antd-style';
import React from 'react';

const { Title, Text } = Typography;

interface HeroSectionProps {
  userName?: string;
}

const useStyles = createStyles(({ token, css }) => ({
  hero: css`
    position: relative;
    background: linear-gradient(
      135deg,
      ${token.colorPrimary} 0%,
      ${token.colorInfo} 100%
    );
    border-radius: ${token.borderRadiusLG}px;
    padding: ${token.paddingLG}px;
    overflow: hidden;
    margin-bottom: ${token.marginLG}px;

    @media (min-width: 768px) {
      padding: ${token.paddingXL}px;
      margin-bottom: ${token.marginXL}px;
    }

    &::before {
      content: "";
      position: absolute;
      top: -50%;
      right: -20%;
      width: 300px;
      height: 300px;
      background: radial-gradient(
        circle,
        rgba(255, 255, 255, 0.1) 0%,
        transparent 70%
      );
      border-radius: 50%;

      @media (min-width: 768px) {
        right: -10%;
        width: 400px;
        height: 400px;
      }
    }
  `,

  content: css`
    position: relative;
    z-index: 1;
    max-width: 100%;

    @media (min-width: 768px) {
      max-width: 600px;
    }
  `,

  greeting: css`
    display: flex;
    align-items: center;
    gap: ${token.marginXS}px;
    margin-bottom: ${token.marginSM}px;
    color: rgba(255, 255, 255, 0.9);
    font-size: ${token.fontSize}px;

    @media (min-width: 768px) {
      gap: ${token.marginSM}px;
      margin-bottom: ${token.marginMD}px;
      font-size: ${token.fontSizeLG}px;
    }
  `,

  greetingIcon: css`
    font-size: 18px;

    @media (min-width: 768px) {
      font-size: 22px;
    }
  `,

  title: css`
    color: white !important;
    font-size: 24px !important;
    font-weight: 700 !important;
    margin-bottom: ${token.marginSM}px !important;
    line-height: 1.2 !important;

    @media (min-width: 768px) {
      font-size: ${token.fontSizeHeading1}px !important;
      margin-bottom: ${token.marginMD}px !important;
    }
  `,

  subtitle: css`
    color: rgba(255, 255, 255, 0.95);
    font-size: ${token.fontSize}px;
    margin-bottom: ${token.marginMD}px;
    line-height: 1.5;
    display: none;

    @media (min-width: 768px) {
      display: block;
      font-size: ${token.fontSizeLG}px;
      margin-bottom: ${token.marginLG}px;
    }
  `,

  stats: css`
    display: flex;
    gap: ${token.marginMD}px;
    flex-wrap: wrap;

    @media (min-width: 768px) {
      gap: ${token.marginXL}px;
    }
  `,

  statItem: css`
    display: flex;
    align-items: center;
    gap: ${token.marginXS}px;
    font-size: ${token.fontSizeSM}px;

    @media (min-width: 768px) {
      gap: ${token.marginSM}px;
      font-size: ${token.fontSize}px;
    }
  `,

  statIcon: css`
    font-size: 16px;
    color: #fbbf24;

    @media (min-width: 768px) {
      font-size: 18px;
    }
  `,

  statLabel: css`
    color: rgba(255, 255, 255, 0.8);
  `,

  statValue: css`
    color: white;
    font-weight: 600;
    margin-left: ${token.marginXXS}px;
  `,
}));

export const HeroSection: React.FC<HeroSectionProps> = ({
  userName = 'The Herta',
}) => {
  const { styles } = useStyles();

  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12
      ? 'Good Morning'
      : currentHour < 18
        ? 'Good Afternoon'
        : 'Good Evening';

  return (
    <div className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.greeting}>
          <RobotOutlined className={styles.greetingIcon} />
          <span>
            {greeting}, {userName}
          </span>
        </div>

        <Title className={styles.title}>Control System</Title>

        <Text className={styles.subtitle}>
          All systems operational. Your agents are ready to execute tasks with
          genius-level efficiency.
        </Text>

        <div className={styles.stats}>
          <div className={styles.statItem}>
            <ThunderboltOutlined className={styles.statIcon} />
            <span className={styles.statLabel}>Status:</span>
            <span className={styles.statValue}>Optimal</span>
          </div>
          <div className={styles.statItem}>
            <RobotOutlined className={styles.statIcon} />
            <span className={styles.statLabel}>Active:</span>
            <span className={styles.statValue}>12</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
