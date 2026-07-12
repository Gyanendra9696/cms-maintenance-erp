// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const login = async (credentials: { username: string; password: string }) => {
  const users = JSON.parse(localStorage.getItem('cms_users') || '[]');
  const user = users.find((u: any) => u.username === credentials.username && u.password === credentials.password);

  if (user) {
    let role = user.role.toUpperCase().replace(' ', '_');
    return {
      token: 'dummy-jwt-token',
      refreshToken: 'dummy-refresh-token',
      user: {
        id: user.empId,
        role: role,
        permissions: ['all']
      }
    };
  }

  // Temporary development login for Super Admin
  if (credentials.username === 'superadmin' && credentials.password === 'Admin@123') {
    return {
      token: 'dummy-jwt-token',
      refreshToken: 'dummy-refresh-token',
      user: {
        id: '1',
        role: 'SUPER_ADMIN',
        permissions: ['all']
      }
    };
  }
  throw new Error('Invalid credentials');
};

export const refreshToken = async (_token: string) => {
  // Mocked for development
  return { token: 'new-dummy-jwt-token' };
};

export const logout = async (_token: string) => {
  // Mocked for development
};
