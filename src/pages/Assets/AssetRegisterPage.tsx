import { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCampusFilteredInventory } from '../../hooks/useCampusFilteredInventory';
import { CampusFilter } from '../../components/Common/CampusFilter';

export const AssetRegisterPage = () => {
    const { user } = useAuth();
    const { inventoryItems } = useCampusFilteredInventory();
    const [selectedCampus, setSelectedCampus] = useState("ALL");
    
    const filteredRecords = useMemo(() => {
        if (user?.role === 'SUPER_ADMIN' && selectedCampus !== 'ALL') {
            return inventoryItems.filter(item => item.campus === selectedCampus);
        }
        return inventoryItems;
    }, [inventoryItems, selectedCampus, user]);

    console.log("Asset Page Count", filteredRecords.length);
    console.table(
        filteredRecords.slice(0,10).map(i=>({
        item:i.itemName,
        campus:i.campus
        }))
    );

    return (
        <div className="container-fluid p-4">
            <h3 className="mb-4">Asset Management</h3>
            
            {user?.role === 'SUPER_ADMIN' && (
                <div className="card shadow-sm border-0 p-4 mb-4">
                    <div className="row align-items-center">
                        <div className="col-md-3">
                            <label className="form-label fw-bold">Select Campus</label>
                            <CampusFilter selectedCampus={selectedCampus} onCampusChange={setSelectedCampus} />
                        </div>
                    </div>
                </div>
            )}

            {filteredRecords.length > 0 ? (
                <div className="table-responsive rounded shadow-sm bg-white">
                    <table className="table table-hover table-striped table-bordered align-middle mb-0">
                        <thead className="table-light align-middle text-center">
                            <tr>
                                <th>Item Code</th>
                                <th className="text-start">Item Name</th>
                                <th>Category</th>
                                <th>Unit</th>
                                <th>Campus</th>
                                <th className="text-end">Current Stock</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRecords.map((item: any, i: number) => (
                                <tr key={i}>
                                    <td className="text-center font-monospace">{item.itemCode}</td>
                                    <td className="text-truncate" style={{ maxWidth: '200px' }} title={item.itemName}>{item.itemName}</td>
                                    <td className="text-center">{item.category}</td>
                                    <td className="text-center">{item.unit}</td>
                                    <td className="text-center">{item.campus}</td>
                                    <td className="text-end fw-bold">{item.currentStock}</td>
                                    <td className="text-center"><span className="badge bg-primary">{item.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="alert alert-warning">No Asset Records Found</div>
            )}
        </div>
    );
};
