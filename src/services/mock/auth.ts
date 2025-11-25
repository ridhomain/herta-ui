/**
 * Mock Authentication Service
 * Simple mock for development without backend
 */

const MOCK_TOKEN_KEY = 'herta_mock_token';
const MOCK_USER_KEY = 'herta_mock_user';

// Mock user database
const MOCK_USERS = {
  admin: {
    userid: 'herta-001',
    name: 'The Herta',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
    email: 'herta@genius-society.space',
    signature: 'Genius Society Member #83',
    title: 'Genius Scientist',
    group: 'Herta Space Station',
    notifyCount: 12,
    unreadCount: 5,
    country: 'Space',
    access: 'admin',
    geographic: {
      province: { label: 'Cosmos', key: 'cosmos' },
      city: { label: 'Herta Space Station', key: 'herta-station' },
    },
    address: 'Herta Space Station, Sector 7',
    phone: '000-0000-0000',
  },
  puppet: {
    userid: 'puppet-001',
    name: 'Puppet #7',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png',
    email: 'puppet007@herta-station.space',
    signature: 'Autonomous Mode Active',
    title: 'Puppet Operator',
    group: 'Puppet Division',
    notifyCount: 5,
    unreadCount: 2,
    country: 'Space',
    access: 'user',
    geographic: {
      province: { label: 'Cosmos', key: 'cosmos' },
      city: { label: 'Herta Space Station', key: 'herta-station' },
    },
    address: 'Herta Space Station, Sector 3',
    phone: '000-0000-0007',
  },
  herta: {
    userid: 'herta-genius-83',
    name: 'The Herta',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
    email: 'herta@genius-society.space',
    signature: 'Are the puppets not "me" as well?',
    title: 'Genius Society Member #83',
    group: 'Genius Society',
    notifyCount: 20,
    unreadCount: 8,
    country: 'Space',
    access: 'admin',
    geographic: {
      province: { label: 'Cosmos', key: 'cosmos' },
      city: { label: 'Herta Space Station', key: 'herta-station' },
    },
    address: 'Herta Space Station, Main Lab',
    phone: '083-0083-0083',
  },
};

/**
 * Check if user is logged in (has valid token)
 */
export function isLoggedIn(): boolean {
  if (typeof window === 'undefined') return false;
  const token = localStorage.getItem(MOCK_TOKEN_KEY);
  return !!token;
}

/**
 * Get current user from localStorage
 */
export function getCurrentUser(): API.CurrentUser | null {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem(MOCK_USER_KEY);
  if (!userStr) return null;

  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

/**
 * Mock login
 */
export function mockLogin(username: string, password: string): Promise<{
  success: boolean;
  user?: API.CurrentUser;
  error?: string;
}> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Validate credentials
      const validCredentials = [
        { username: 'admin', password: 'herta123', userKey: 'admin' },
        { username: 'puppet', password: 'puppet123', userKey: 'puppet' },
        { username: 'herta', password: 'genius123', userKey: 'herta' },
      ];

      const credential = validCredentials.find(
        (c) => c.username === username && c.password === password
      );

      if (!credential) {
        resolve({
          success: false,
          error: 'Invalid username or password',
        });
        return;
      }

      // Get user data
      const user = MOCK_USERS[credential.userKey as keyof typeof MOCK_USERS];

      // Store token and user
      const mockToken = `mock_token_${Date.now()}_${username}`;
      localStorage.setItem(MOCK_TOKEN_KEY, mockToken);
      localStorage.setItem(MOCK_USER_KEY, JSON.stringify(user));

      resolve({
        success: true,
        user,
      });
    }, 500); // Simulate network delay
  });
}

/**
 * Mock logout
 */
export function mockLogout(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      localStorage.removeItem(MOCK_TOKEN_KEY);
      localStorage.removeItem(MOCK_USER_KEY);
      resolve();
    }, 300);
  });
}

/**
 * Mock fetch current user
 */
export function mockFetchCurrentUser(): Promise<API.CurrentUser | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = getCurrentUser();
      resolve(user);
    }, 200);
  });
}
