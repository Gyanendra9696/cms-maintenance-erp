import { useState, useEffect } from 'react';

export const useUserData = () => {
    const [users, setUsers] = useState<any[]>(() => {
        const saved = JSON.parse(localStorage.getItem('cms_users') || '[]');
        if (!saved.some((u: any) => u.role === 'SUPER_ADMIN')) {
            const now = new Date();
            const localDate = now.toLocaleDateString('en-GB', { year: 'numeric', month: '2-digit', day: '2-digit' }).split('/').reverse().join('-');
            const superAdmin = {
                userId: `USER-${Date.now()}`,
                empId: 'SA001',
                name: 'Super Admin',
                email: 'superadmin@cms.edu',
                mobile: '0000000000',
                campus: 'Head Office',
                department: 'Administration',
                designation: 'System Administrator',
                role: 'SUPER_ADMIN',
                username: 'superadmin',
                password: 'Admin@123',
                status: 'Active',
                createdDate: localDate,
                lastUpdated: localDate,
                createdBy: null
            };
            const updated = [...saved, superAdmin];
            localStorage.setItem('cms_users', JSON.stringify(updated));
            return updated;
        }
        return saved;
    });

    useEffect(() => {
        localStorage.setItem('cms_users', JSON.stringify(users));
    }, [users]);

    const addUser = (user: any) => {
        const now = new Date();
        const localDate = now.toLocaleDateString('en-GB', { year: 'numeric', month: '2-digit', day: '2-digit' }).split('/').reverse().join('-');
        
        const newUser = {
            ...user,
            userId: `USER-${Date.now()}`,
            createdDate: localDate,
            lastUpdated: localDate,
            createdBy: null
        };
        setUsers([...users, newUser]);
    };

    const updateUser = (userId: string, updatedUser: any) => {
        const now = new Date();
        const localDate = now.toLocaleDateString('en-GB', { year: 'numeric', month: '2-digit', day: '2-digit' }).split('/').reverse().join('-');
        setUsers(users.map(u => u.userId === userId ? { ...u, ...updatedUser, lastUpdated: localDate } : u));
    };

    // deleteUser removed as per instructions
    const verifyUserCredentials = (username: string, password: string) => {
        const storedUsers = JSON.parse(localStorage.getItem('cms_users') || '[]');
        
        // Find user
        let user = storedUsers.find((u: any) => u.username === username && u.password === password);
        
        // Fallback for development if 'superadmin' is missing but credentials match hardcoded expectation
        if (!user && username === 'superadmin' && password === 'Admin@123') {
            user = storedUsers.find((u: any) => u.username === 'superadmin');
            if (user) {
                // If found but password didn't match above, check status
                if (user.password !== password) return { success: false, error: 'Invalid credentials' };
            } else {
                // Return generic error if not found even as fallback
                return { success: false, error: 'Invalid credentials' };
            }
        }

        if (!user) return { success: false, error: 'Invalid credentials' };
        if (user.status !== 'Active') return { success: false, error: 'Your account is inactive. Please contact Super Administrator.' };
        return { success: true, user };
    };

    return { users, addUser, updateUser, verifyUserCredentials };
};
