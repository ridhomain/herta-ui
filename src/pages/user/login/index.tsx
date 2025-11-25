/**
 * Herta Puppet System - Login Page
 * Mock authentication for demonstration
 * Inspired by The Herta from Honkai: Star Rail
 */

import { LockOutlined, RobotOutlined, UserOutlined } from '@ant-design/icons';
import {
  LoginForm,
  ProFormCheckbox,
  ProFormText,
} from '@ant-design/pro-components';
import {
  FormattedMessage,
  Helmet,
  history,
  SelectLang,
  useIntl,
  useModel,
} from '@umijs/max';
import { Alert, App, Typography } from 'antd';
import { createStyles } from 'antd-style';
import React, { useState } from 'react';
import { flushSync } from 'react-dom';
import { Footer } from '@/components';
import { mockLogin } from '@/services/mock/auth';
import { HertaDesignTokens } from '@/themes/herta-tokens';
import Settings from '../../../../config/defaultSettings';

const { Title, Text, Paragraph } = Typography;

const useStyles = createStyles(({ token }) => {
  return {
    lang: {
      width: 42,
      height: 42,
      lineHeight: '42px',
      position: 'fixed',
      right: 16,
      top: 16,
      borderRadius: token.borderRadius,
      zIndex: 1000,
      ':hover': {
        backgroundColor: token.colorBgTextHover,
      },
    },
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      overflow: 'auto',
      background: `linear-gradient(135deg, ${HertaDesignTokens.color.primary[50]} 0%, ${HertaDesignTokens.color.secondary[50]} 100%)`,
      position: 'relative',
    },
    backgroundDecoration: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      zIndex: 0,
      '&::before': {
        content: '""',
        position: 'absolute',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${HertaDesignTokens.color.primary[200]} 0%, transparent 70%)`,
        top: '-200px',
        right: '-100px',
        opacity: 0.5,
      },
      '&::after': {
        content: '""',
        position: 'absolute',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${HertaDesignTokens.color.secondary[200]} 0%, transparent 70%)`,
        bottom: '-100px',
        left: '-50px',
        opacity: 0.4,
      },
    },
    content: {
      position: 'relative',
      zIndex: 1,
      flex: '1',
      padding: '32px 0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    },
    heroSection: {
      textAlign: 'center',
      marginBottom: '48px',
      maxWidth: '600px',
      padding: '0 24px',
    },
    heroIcon: {
      fontSize: '72px',
      color: HertaDesignTokens.color.primary[600],
      marginBottom: '24px',
      animation: 'float 3s ease-in-out infinite',
    },
    heroTitle: {
      fontSize: '42px !important',
      fontWeight: '700 !important',
      background: `linear-gradient(135deg, ${HertaDesignTokens.color.primary[600]} 0%, ${HertaDesignTokens.color.secondary[600]} 100%)`,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '16px !important',
    },
    heroSubtitle: {
      fontSize: '18px',
      color: HertaDesignTokens.color.neutral[600],
      marginBottom: '8px',
    },
    heroDescription: {
      fontSize: '14px',
      color: HertaDesignTokens.color.neutral[500],
      fontStyle: 'italic',
    },
    loginCard: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      boxShadow: HertaDesignTokens.shadow.xl,
      border: `1px solid ${HertaDesignTokens.color.neutral[200]}`,
    },
    mockCredentials: {
      background: HertaDesignTokens.color.primary[50],
      border: `1px solid ${HertaDesignTokens.color.primary[200]}`,
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '24px',
      fontSize: '13px',
    },
    credentialItem: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '8px',
      '&:last-child': {
        marginBottom: 0,
      },
    },
    credentialLabel: {
      fontWeight: 600,
      color: HertaDesignTokens.color.primary[700],
    },
    credentialValue: {
      fontFamily: HertaDesignTokens.typography.fontFamily.mono,
      color: HertaDesignTokens.color.neutral[700],
      background: 'rgba(255, 255, 255, 0.7)',
      padding: '2px 8px',
      borderRadius: '4px',
    },
  };
});

const Lang = () => {
  const { styles } = useStyles();
  return (
    <div className={styles.lang} data-lang>
      {SelectLang && <SelectLang />}
    </div>
  );
};

const LoginMessage: React.FC<{
  content: string;
}> = ({ content }) => {
  return (
    <Alert
      style={{
        marginBottom: 24,
      }}
      message={content}
      type="error"
      showIcon
    />
  );
};

const Login: React.FC = () => {
  const [userLoginState, setUserLoginState] = useState<{
    status?: 'ok' | 'error';
    type?: string;
  }>({});
  const { initialState, setInitialState } = useModel('@@initialState');
  const { styles } = useStyles();
  const { message } = App.useApp();
  const intl = useIntl();

  const fetchUserInfo = async () => {
    // Mock user info
    const mockUser = {
      name: 'The Herta',
      avatar:
        'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
      userid: 'herta-001',
      email: 'herta@genius-society.space',
      signature: 'Genius Society Member #83',
      title: 'Genius Scientist',
      group: 'Herta Space Station',
      notifyCount: 12,
      unreadCount: 5,
      country: 'Space',
      access: 'admin',
      geographic: {
        province: {
          label: 'Cosmos',
          key: 'cosmos',
        },
        city: {
          label: 'Herta Space Station',
          key: 'herta-station',
        },
      },
      address: 'Herta Space Station, Sector 7',
      phone: '000-0000-0000',
    };

    flushSync(() => {
      setInitialState((s) => ({
        ...s,
        currentUser: mockUser,
      }));
    });

    return mockUser;
  };

  const handleSubmit = async (values: {
    username: string;
    password: string;
  }) => {
    try {
      // Use mock login service
      const result = await mockLogin(values.username, values.password);

      if (result.success && result.user) {
        const defaultLoginSuccessMessage = intl.formatMessage({
          id: 'pages.login.success',
          defaultMessage: 'Login successful! Direct control mode activated.',
        });
        message.success(defaultLoginSuccessMessage);

        // Update initial state with logged in user
        flushSync(() => {
          setInitialState((s) => ({
            ...s,
            currentUser: result.user,
          }));
        });

        // Redirect to dashboard
        const urlParams = new URL(window.location.href).searchParams;
        const redirect = urlParams.get('redirect') || '/dashboard';
        history.push(redirect);

        return;
      }

      // Login failed
      setUserLoginState({
        status: 'error',
        type: 'account',
      });
    } catch (error) {
      const defaultLoginFailureMessage = intl.formatMessage({
        id: 'pages.login.failure',
        defaultMessage: 'Login failed. Puppet authentication error.',
      });
      console.log(error);
      message.error(defaultLoginFailureMessage);
    }
  };

  const { status } = userLoginState;

  return (
    <div className={styles.container}>
      <Helmet>
        <title>
          {intl.formatMessage({
            id: 'menu.login',
            defaultMessage: 'Login',
          })}
          {Settings.title && ` - ${Settings.title}`}
        </title>
      </Helmet>
      <div className={styles.backgroundDecoration} />
      <Lang />

      <div className={styles.content}>
        <div className={styles.heroSection}>
          <RobotOutlined className={styles.heroIcon} />
          <Title className={styles.heroTitle}>Herta Puppet System</Title>
          <Paragraph className={styles.heroSubtitle}>
            Genius Society Member #83
          </Paragraph>
          <Text className={styles.heroDescription}>
            "Are the puppets not 'me' as well?"
          </Text>
        </div>

        <div className={styles.loginCard}>
          <LoginForm
            contentStyle={{
              minWidth: 320,
              maxWidth: '400px',
            }}
            logo={false}
            title="Puppet Authentication"
            subTitle="Direct Control Mode Access"
            initialValues={{
              autoLogin: true,
            }}
            onFinish={async (values) => {
              await handleSubmit(
                values as { username: string; password: string },
              );
            }}
          >
            <div className={styles.mockCredentials}>
              <div
                style={{
                  marginBottom: '12px',
                  fontWeight: 600,
                  color: HertaDesignTokens.color.primary[800],
                }}
              >
                Mock Credentials (Demo Only):
              </div>
              <div className={styles.credentialItem}>
                <span className={styles.credentialLabel}>Admin:</span>
                <span className={styles.credentialValue}>admin / herta123</span>
              </div>
              <div className={styles.credentialItem}>
                <span className={styles.credentialLabel}>Puppet:</span>
                <span className={styles.credentialValue}>
                  puppet / puppet123
                </span>
              </div>
              <div className={styles.credentialItem}>
                <span className={styles.credentialLabel}>Herta:</span>
                <span className={styles.credentialValue}>
                  herta / genius123
                </span>
              </div>
            </div>

            {status === 'error' && (
              <LoginMessage
                content={intl.formatMessage({
                  id: 'pages.login.accountLogin.errorMessage',
                  defaultMessage:
                    'Invalid credentials. Please use the mock accounts above.',
                })}
              />
            )}

            <ProFormText
              name="username"
              fieldProps={{
                size: 'large',
                prefix: (
                  <UserOutlined
                    style={{ color: HertaDesignTokens.color.primary[500] }}
                  />
                ),
              }}
              placeholder="Username"
              rules={[
                {
                  required: true,
                  message: (
                    <FormattedMessage
                      id="pages.login.username.required"
                      defaultMessage="Please enter username"
                    />
                  ),
                },
              ]}
            />
            <ProFormText.Password
              name="password"
              fieldProps={{
                size: 'large',
                prefix: (
                  <LockOutlined
                    style={{ color: HertaDesignTokens.color.primary[500] }}
                  />
                ),
              }}
              placeholder="Password"
              rules={[
                {
                  required: true,
                  message: (
                    <FormattedMessage
                      id="pages.login.password.required"
                      defaultMessage="Please enter password"
                    />
                  ),
                },
              ]}
            />

            <div
              style={{
                marginBottom: 24,
              }}
            >
              <ProFormCheckbox noStyle name="autoLogin">
                <FormattedMessage
                  id="pages.login.rememberMe"
                  defaultMessage="Remember puppet configuration"
                />
              </ProFormCheckbox>
            </div>
          </LoginForm>
        </div>
      </div>

      <Footer />

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
