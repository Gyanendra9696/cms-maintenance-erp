import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '../context/AuthContext';
import { useUserData } from '../hooks/useUserData';
import { useNavigate } from 'react-router-dom';

const schema = yup.object({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required').min(8, 'Password must be at least 8 characters'),
  rememberMe: yup.boolean(),
}).required();

export const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const { verifyUserCredentials } = useUserData();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: any) => {
    const result = verifyUserCredentials(data.username, data.password);
    
    if (result.success) {
      const user = result.user;
      let role = user.role.toUpperCase().replace(/\s+/g, '_');
      login({
        token: 'dummy-jwt-token',
        refreshToken: 'dummy-refresh-token',
        user: {
          id: user.userId,
          role: role,
          permissions: [],
          employeeId: user.empId,
          fullName: user.name,
          email: user.email,
          mobile: user.mobile,
          designation: user.designation,
          department: user.department,
          campus: user.campus,
          status: user.status
        }
      });
      
      if (role === 'SUPER_ADMIN') {
        navigate('/dashboard');
      } else if (role === 'STORE_KEEPER') {
        navigate('/store/dashboard');
      }
    } else {
      alert(result.error);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card p-4 shadow" style={{ width: '400px' }}>
        <h2 className="text-center mb-1">CMS Maintenance Management System</h2>
        <h4 className="text-center mb-4 text-muted">Super Administrator Login</h4>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label className="form-label">Username / Email</label>
            <input {...register('username')} className={`form-control ${errors.username ? 'is-invalid' : ''}`} />
            <div className="invalid-feedback">{errors.username?.message}</div>
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <div className="input-group">
              <input type={showPassword ? 'text' : 'password'} {...register('password')} className={`form-control ${errors.password ? 'is-invalid' : ''}`} />
              <button className="btn btn-outline-secondary" type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <div className="invalid-feedback d-block">{errors.password?.message}</div>
          </div>
          <div className="mb-3 form-check">
            <input type="checkbox" {...register('rememberMe')} className="form-check-input" id="rememberMe" />
            <label className="form-check-label" htmlFor="rememberMe">Remember Me</label>
          </div>
          <button type="submit" className="btn btn-primary w-100">Login</button>
        </form>
        <div className="text-center mt-3">
          <a href="/forgot-password">Forgot Password?</a>
        </div>
      </div>
    </div>
  );
};
