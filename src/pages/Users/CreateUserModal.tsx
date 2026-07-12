import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

export const CreateUserModal = ({ show, onClose, onSave, initialData }: { show: boolean, onClose: () => void, onSave: (user: any) => void, initialData?: any }) => {
  const dynamicSchema = yup.object({
    empId: yup.string().required('Employee ID is required'),
    name: yup.string().required('Full Name is required'),
    email: yup.string().email('Invalid Email').required('Email is required'),
    mobile: yup.string().required('Mobile Number is required'),
    campus: yup.string().required('Campus is required'),
    department: yup.string().required('Department is required'),
    designation: yup.string().required('Designation is required'),
    role: yup.string().required('Role is required'),
    username: yup.string().required('Username is required'),
    password: yup.string().nullable().transform((_, v) => (v === '' ? null : v)).min(6, 'Password must be at least 6 chars'),
    confirmPassword: yup.string().nullable().oneOf([yup.ref('password')], 'Passwords must match'),
    status: yup.string().required('Status is required'),
  });

  const { register, handleSubmit, formState: { errors }, reset, watch, setValue, setError, clearErrors } = useForm({
    resolver: yupResolver(dynamicSchema),
    defaultValues: { status: 'Active' }
  });

  const department = watch('department');

  const deptMap: { [key: string]: string } = {
    'Store': 'ST',
    'Electrical': 'EL',
    'Workforce Maintenance': 'WFD',
    'HVAC': 'HVAC',
    'Solar': 'SOL',
    'RO Plant': 'RO',
    'IT': 'IT',
    'HR': 'HR',
    'Accounts': 'ACC',
    'Purchase': 'PUR',
    'Administration': 'ADM',
    'Security': 'SEC',
    'Transport': 'TRN'
  };

  useEffect(() => {
    if (show && department && !initialData) {
      const code = deptMap[department];
      if (!code) {
        setValue('empId', '');
        setValue('username', '');
        setError('empId', { type: 'manual', message: 'Department code is not configured. Please contact Administrator.' });
        setError('username', { type: 'manual', message: 'Department code is not configured. Please contact Administrator.' });
        return;
      }
      
      clearErrors(['empId', 'username']);

      const users = JSON.parse(localStorage.getItem('cms_users') || '[]');
      const regex = /^CMS-([A-Z0-9]+)-(\d{5})$/;
      
      let maxSeq = 0;
      users.forEach((u: any) => {
        const match = u.empId?.match(regex);
        if (match && match[1] === code) {
          const seq = parseInt(match[2], 10);
          if (seq > maxSeq) maxSeq = seq;
        }
      });

      const nextSeq = (maxSeq + 1).toString().padStart(5, '0');
      const newId = `CMS-${code}-${nextSeq}`;
      
      setValue('empId', newId);
      setValue('username', newId.toLowerCase());
    }
  }, [show, department, setValue, setError, clearErrors, initialData]);

  useEffect(() => {
    if (show && initialData) {
      const { password, ...dataToLoad } = initialData;
      reset({ ...dataToLoad, password: '', confirmPassword: '' });
    } else if (show) {
      reset({ status: 'Active', empId: '', username: '' });
    }
  }, [show, initialData, reset]);

  const onSubmit = (data: any) => {
    const payload = { ...data };
    if (!payload.password) delete payload.password;
    delete payload.confirmPassword;
    onSave(payload);
    reset();
    onClose();
  };

  if (!show) return null;

  const roles = ['Super Admin', 'Admin', 'Store Keeper', 'Purchase Officer', 'Maintenance Engineer', 'J.E', 'Principal', 'Technician'];
  const departments = Object.keys(deptMap);

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header"><h5>{initialData ? 'Edit User' : 'Create User'}</h5><button className="btn-close" onClick={onClose}></button></div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="modal-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Employee ID *</label>
                  <input type="text" {...register('empId')} className="form-control" readOnly />
                  <small className="text-danger">{errors.empId?.message}</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Full Name *</label>
                  <input type="text" {...register('name')} className="form-control" />
                  <small className="text-danger">{errors.name?.message}</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Username *</label>
                  <input type="text" {...register('username')} className="form-control" readOnly />
                  <small className="text-danger">{errors.username?.message}</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email *</label>
                  <input type="email" {...register('email')} className="form-control" />
                  <small className="text-danger">{errors.email?.message}</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Mobile *</label>
                  <input type="text" {...register('mobile')} className="form-control" />
                  <small className="text-danger">{errors.mobile?.message}</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Department *</label>
                  <select {...register('department')} className="form-select">
                    <option value="">Select Department</option>
                    {departments.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  <small className="text-danger">{errors.department?.message}</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Campus *</label>
                  <input type="text" {...register('campus')} className="form-control" />
                  <small className="text-danger">{errors.campus?.message}</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Designation *</label>
                  <input type="text" {...register('designation')} className="form-control" />
                  <small className="text-danger">{errors.designation?.message}</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Password {initialData ? '(Leave blank to keep)' : '*'}</label>
                  <input type="password" {...register('password')} className="form-control" />
                  <small className="text-danger">{errors.password?.message}</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Confirm Password {initialData ? '(Leave blank to keep)' : '*'}</label>
                  <input type="password" {...register('confirmPassword')} className="form-control" />
                  <small className="text-danger">{errors.confirmPassword?.message}</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Role *</label>
                  <select {...register('role')} className="form-select">
                    <option value="">Select Role</option>
                    {roles.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  <small className="text-danger">{errors.role?.message}</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Status *</label>
                  <select {...register('status')} className="form-select">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer"><button type="submit" className="btn btn-primary">{initialData ? 'Update User' : 'Save User'}</button></div>
          </form>
        </div>
      </div>
    </div>
  );
};
