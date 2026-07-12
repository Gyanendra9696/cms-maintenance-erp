import { useGRNData } from '../../hooks/useGRNData';

export const GRNHistoryModal = ({ show, onClose, data }: { show: boolean, onClose: () => void, data: any }) => {
    const { grns } = useGRNData();
    
    if (!show || !data) return null;

    const fullGRN = grns.find(g => g.grnNumber === data.grnNumber);
    const getValue = (val: any) => (val === null || val === undefined || val === '' ? 'Not Available' : val);

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content rounded-3 shadow">
                    <div className="modal-header">
                        <h5 className="modal-title">GRN History</h5>
                        <button className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        {!fullGRN ? (
                            <div className="alert alert-warning">Audit Metadata Not Found</div>
                        ) : (
                            <>
                                <div className="card mb-3">
                                    <div className="card-header fw-bold bg-light">CREATOR INFORMATION</div>
                                    <div className="card-body">
                                        <div className="row">
                                            <div className="col-md-6">
                                                <p><strong>Name:</strong> {getValue(fullGRN.createdByName)}</p>
                                                <p><strong>Employee ID:</strong> {getValue(fullGRN.createdByEmployeeId)}</p>
                                                <p><strong>Email ID:</strong> {getValue(fullGRN.createdByEmail)}</p>
                                            </div>
                                            <div className="col-md-6">
                                                <p><strong>Designation:</strong> {getValue(fullGRN.createdByDesignation)}</p>
                                                <p><strong>Department:</strong> {getValue(fullGRN.createdByDepartment)}</p>
                                                <p><strong>Campus:</strong> {getValue(fullGRN.createdByCampus)}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="card mb-3">
                                    <div className="card-header fw-bold bg-light">GRN INFORMATION</div>
                                    <div className="card-body">
                                        <div className="row">
                                            <div className="col-md-6">
                                                <p><strong>GRN Number:</strong> {getValue(fullGRN.grnNumber)}</p>
                                                <p><strong>GRN Date:</strong> {getValue(fullGRN.date)}</p>
                                            </div>
                                            <div className="col-md-6">
                                                <p><strong>Transaction Type:</strong> {getValue(data.transactionType)}</p>
                                                <p><strong>Created Date:</strong> {getValue(fullGRN.createdDate)}</p>
                                                <p><strong>Created Time:</strong> {getValue(fullGRN.createdTime)}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="card">
                                    <div className="card-header fw-bold bg-light">SYSTEM INFORMATION</div>
                                    <div className="card-body">
                                        <div className="row">
                                            <div className="col-md-6">
                                                <p><strong>Last Updated On:</strong> {getValue(fullGRN.lastUpdatedOn)}</p>
                                            </div>
                                            <div className="col-md-6">
                                                <p><strong>Source:</strong> {getValue(fullGRN.source)}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                    <div className="modal-footer">
                        <button className="btn btn-secondary" onClick={onClose}>Close</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
