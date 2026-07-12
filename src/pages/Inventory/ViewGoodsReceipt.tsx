import { useParams } from 'react-router-dom';
import { useGRNData } from '../../hooks/useGRNData';

export const ViewGoodsReceipt = () => {
    const { id } = useParams();
    const { grns } = useGRNData();
    const grn = grns.find(g => g.id === Number(id));

    if (!grn) return <div className="p-4">GRN not found</div>;

    const getValue = (val: any) => (val === null || val === undefined || val === '' ? 'N/A' : val);

    return (
        <div className="container-fluid p-4">
            <div className="d-flex justify-content-between mb-4">
                <h4>Goods Receipt Details</h4>
                <button className="btn btn-primary d-print-none" onClick={() => window.print()}>Print</button>
            </div>

            {/* Header Info */}
            <div className="card shadow-sm mb-4">
                <div className="card-header bg-white fw-bold">GRN INFORMATION</div>
                <div className="card-body">
                    <div className="row">
                        <div className="col-md-3"><p><strong>Campus:</strong> {getValue(grn.createdByCampus)}</p></div>
                        <div className="col-md-3"><p><strong>Store:</strong> Central Store</p></div>
                        <div className="col-md-3"><p><strong>GRN Number:</strong> {getValue(grn.grnNumber)}</p></div>
                        <div className="col-md-3"><p><strong>GRN Date:</strong> {getValue(grn.grnDate)}</p></div>
                        <div className="col-md-3"><p><strong>Vendor:</strong> {getValue(grn.vendor)}</p></div>
                        <div className="col-md-3"><p><strong>Invoice Number:</strong> {getValue(grn.invoiceNumber)}</p></div>
                        <div className="col-md-3"><p><strong>Invoice Date:</strong> {getValue(grn.invoiceDate)}</p></div>
                        <div className="col-md-3"><p><strong>Status:</strong> <span className="badge bg-success">{getValue(grn.status)}</span></p></div>
                    </div>
                </div>
            </div>

            {/* Item Table */}
            <div className="card shadow-sm mb-4">
                <div className="card-header bg-white fw-bold">ITEM DETAILS</div>
                <div className="card-body">
                    <table className="table table-bordered">
                        <thead>
                            <tr><th>Code</th><th>Name</th><th>Brand</th><th>Unit</th><th>Qty</th><th>Rate</th><th>GST%</th><th>Total</th><th>Asset/Warranty</th></tr>
                        </thead>
                        <tbody>
                            {grn.items.map((item: any, i: number) => (
                                <tr key={i}>
                                    <td>{getValue(item.itemId)}</td>
                                    <td>{getValue(item.itemName)}</td>
                                    <td>{getValue(item.brand)}</td>
                                    <td>{getValue(item.unit)}</td>
                                    <td>{getValue(item.qty)}</td>
                                    <td>{getValue(item.rate)}</td>
                                    <td>{getValue(item.gst)}</td>
                                    <td>{(Number(item.qty) * Number(item.rate) * (1 + Number(item.gst)/100)).toFixed(2)}</td>
                                    <td>
                                        {item.itemNature === 'Non-Consumable Item' ? (
                                            <>
                                                <div>Cap: {getValue(item.capacityValue)} {getValue(item.capacityUnit)}</div>
                                                <div>War: {item.warrantyAvailable === 'Yes' ? `${getValue(item.warrantyStartDate)} to ${getValue(item.warrantyEndDate)}` : 'No'}</div>
                                            </>
                                        ) : 'N/A'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Audit Info */}
            <div className="card shadow-sm">
                <div className="card-header bg-white fw-bold">AUDIT INFORMATION</div>
                <div className="card-body">
                    <div className="row">
                        <div className="col-md-3"><p><strong>Created By:</strong> {getValue(grn.createdByName)}</p></div>
                        <div className="col-md-3"><p><strong>Emp ID:</strong> {getValue(grn.createdByEmployeeId)}</p></div>
                        <div className="col-md-3"><p><strong>Designation:</strong> {getValue(grn.createdByDesignation)}</p></div>
                        <div className="col-md-3"><p><strong>Department:</strong> {getValue(grn.createdByDepartment)}</p></div>
                        <div className="col-md-3"><p><strong>Campus:</strong> {getValue(grn.createdByCampus)}</p></div>
                        <div className="col-md-3"><p><strong>Date:</strong> {getValue(grn.createdDate)}</p></div>
                        <div className="col-md-3"><p><strong>Time:</strong> {getValue(grn.createdTime)}</p></div>
                    </div>
                </div>
            </div>
        </div>
    );
};
