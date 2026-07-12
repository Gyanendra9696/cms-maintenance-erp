import { useAuth } from '../context/AuthContext';
import 'bootstrap-icons/font/bootstrap-icons.css';

export const Profile = () => {
  const { user } = useAuth();

  // Helper to handle missing values
  const display = (value: any) => value || 'Not Available';

  return (
    <div className="container-fluid p-4">
      <h3 className="mb-4">My Profile</h3>
      
      <div className="row g-4">
        {/* Section 1: Profile Header Card */}
        <div className="col-12">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-body d-flex align-items-center p-4">
              <i className="bi bi-person-circle display-1 text-primary me-4"></i>
              <div>
                <h3 className="mb-1">{display(user?.fullName)}</h3>
                <h5 className="text-muted mb-2">{display(user?.designation)}</h5>
                <div className="d-flex gap-2">
                  <span className="badge bg-primary">{display(user?.role)}</span>
                  <span className="badge bg-success">{display(user?.status)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Professional Information Card */}
        <div className="col-lg-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-white py-3">
              <h5 className="m-0"><i className="bi bi-briefcase me-2"></i>Professional Information</h5>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col-sm-6 text-muted">Employee ID</div>
                <div className="col-sm-6 fw-bold">{display(user?.employeeId)}</div>
              </div>
              <div className="row mb-3">
                <div className="col-sm-6 text-muted">Department</div>
                <div className="col-sm-6 fw-bold">{display(user?.department)}</div>
              </div>
              <div className="row mb-3">
                <div className="col-sm-6 text-muted">Campus</div>
                <div className="col-sm-6 fw-bold">{display(user?.campus)}</div>
              </div>
              <div className="row mb-3">
                <div className="col-sm-6 text-muted">Email</div>
                <div className="col-sm-6 fw-bold">{display(user?.email)}</div>
              </div>
              <div className="row mb-3">
                <div className="col-sm-6 text-muted">Mobile Number</div>
                <div className="col-sm-6 fw-bold">{display(user?.mobile)}</div>
              </div>
              {/* Optional Fields - Not in interface */}
              <div className="row mb-3">
                <div className="col-sm-6 text-muted">Joining Date</div>
                <div className="col-sm-6 fw-bold">Not Available</div>
              </div>
              <div className="row mb-3">
                <div className="col-sm-6 text-muted">Gender</div>
                <div className="col-sm-6 fw-bold">Not Available</div>
              </div>
              <div className="row">
                <div className="col-sm-6 text-muted">Address</div>
                <div className="col-sm-6 fw-bold">Not Available</div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3 & 4: Account/Audit Info */}
        <div className="col-lg-6">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-header bg-white py-3">
              <h5 className="m-0"><i className="bi bi-person-badge me-2"></i>Account Information</h5>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col-sm-6 text-muted">Username</div>
                <div className="col-sm-6 fw-bold">Not Available</div>
              </div>
              <div className="row">
                <div className="col-sm-6 text-muted">Account Status</div>
                <div className="col-sm-6 fw-bold">{display(user?.status)}</div>
              </div>
            </div>
          </div>

          <div className="card shadow-sm border-0">
            <div className="card-header bg-white py-3">
              <h5 className="m-0"><i className="bi bi-journal-check me-2"></i>Audit Information</h5>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col-sm-6 text-muted">Created On</div>
                <div className="col-sm-6 fw-bold">Not Available</div>
              </div>
              <div className="row">
                <div className="col-sm-6 text-muted">Last Updated</div>
                <div className="col-sm-6 fw-bold">Not Available</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
