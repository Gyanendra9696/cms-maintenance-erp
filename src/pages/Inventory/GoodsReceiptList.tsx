import { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCampusFilteredGRN } from '../../hooks/useCampusFilteredGRN';
import { useNavigate } from 'react-router-dom';
import { CampusFilter } from '../../components/Common/CampusFilter';

export const GoodsReceiptList = () => {
    const { user } = useAuth();
    const { grns } = useCampusFilteredGRN();
    const navigate = useNavigate();
    const [selectedCampus, setSelectedCampus] = useState("ALL");

    const filteredGRNs = useMemo(() => {
        if (
            user?.role === 'SUPER_ADMIN' &&
            selectedCampus !== 'ALL'
        ) {
            return grns.filter(
                grn => grn.createdByCampus === selectedCampus
            );
        }

        return grns;

    }, [grns, user, selectedCampus]);

    return (
        <div>
            <div className="d-flex justify-content-between mb-3">
                <h3>Goods Receipt List</h3>
                <div className="d-flex gap-2">
                    {user?.role === 'SUPER_ADMIN' && <CampusFilter selectedCampus={selectedCampus} onCampusChange={setSelectedCampus} />}
                    <button className="btn btn-primary" onClick={() => navigate('/store/goods-receipt/create')}>Create GRN</button>
                </div>
            </div>
            <table className="table shadow-sm bg-white">
                <thead>
                    <tr><th>GRN No</th><th>Date</th><th>Vendor</th><th>Invoice</th><th>Items</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                    {filteredGRNs.map((grn: any) => (
                        <tr key={grn.id}>
                            <td>{grn.grnNumber}</td>
                            <td>{grn.grnDate}</td>
                            <td>{grn.vendor}</td>
                            <td>{grn.invoiceNumber}</td>
                            <td>{grn.items.length}</td>
                            <td><span className="badge bg-success">{grn.status}</span></td>
                            <td><button className="btn btn-sm btn-outline-info" onClick={() => navigate(`/store/goods-receipt/${grn.id}`)}>View</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
