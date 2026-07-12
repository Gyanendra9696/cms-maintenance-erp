import { useGRNData } from '../../hooks/useGRNData';
import { useRef } from 'react';

export const ViewTransactionModal = ({ show, onClose, data }: { show: boolean, onClose: () => void, data: any }) => {
    const { grns } = useGRNData();
    const componentRef = useRef<HTMLDivElement>(null);
    
    if (!show || !data) return null;

    const fullGRN = grns.find(g => g.grnNumber === data.grnNumber);
    const itemDetails = fullGRN?.items.find((i: any) => i.itemId === data.itemCode);

    const getValue = (val: any) => (val === null || val === undefined || val === '' ? 'N/A' : val);

    const handlePrint = () => {
        const printContent = componentRef.current?.innerHTML;
        const originalContent = document.body.innerHTML;
        document.body.innerHTML = `<div class="container p-4">${printContent}</div>`;
        window.print();
        document.body.innerHTML = originalContent;
        window.location.reload();
    };

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <style>{`
                @media print {
                    .card { break-inside: avoid; margin-bottom: 10px; }
                    .table { break-inside: avoid; }
                    thead { display: table-header-group; }
                    tr { break-inside: avoid; }
                    .d-print-none { display: none !important; }
                }
            `}</style>
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header d-print-none">
                        <h5>View Transaction</h5>
                        <button className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body" ref={componentRef}>
                        <div className="text-center mb-4">
                            <h4>CITY MONTESSORI SCHOOL</h4>
                            <h6>Central Store Inventory Management System</h6>
                            <h5>GOODS RECEIPT DETAILS</h5>
                            <span className="badge bg-success">Completed</span>
                        </div>
                        
                        {!fullGRN || !itemDetails ? (
                            <div className="alert alert-warning">Details Not Found</div>
                        ) : (
                            <>
                                <div className="card mb-3">
                                    <div className="card-header fw-bold">TRANSACTION INFORMATION</div>
                                    <div className="card-body">
                                        <table className="table table-sm">
                                            <tbody>
                                                <tr><th>Transaction Type</th><td>{getValue(data.transactionType)}</td></tr>
                                                <tr><th>GRN Number</th><td>{getValue(fullGRN.grnNumber)}</td></tr>
                                                <tr><th>Transaction Date</th><td>{getValue(data.date)}</td></tr>
                                                <tr><th>Status</th><td>{getValue(fullGRN.status)}</td></tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="card mb-3">
                                    <div className="card-header fw-bold">VENDOR INFORMATION</div>
                                    <div className="card-body">
                                        <table className="table table-sm">
                                            <tbody>
                                                <tr><th>Vendor Name</th><td>{getValue(fullGRN.vendor)}</td></tr>
                                                <tr><th>Invoice Number</th><td>{getValue(fullGRN.invoiceNumber)}</td></tr>
                                                <tr><th>Invoice Date</th><td>{getValue(fullGRN.invoiceDate)}</td></tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="card mb-3">
                                    <div className="card-header fw-bold">ITEM INFORMATION</div>
                                    <div className="card-body">
                                        <table className="table table-sm">
                                            <tbody>
                                                <tr><th>Item Name</th><td>{getValue(itemDetails.itemName)}</td></tr>
                                                <tr><th>Item Nature</th><td>{getValue(itemDetails.itemNature)}</td></tr>
                                                <tr><th>Brand</th><td>{getValue(itemDetails.brand)}</td></tr>
                                                <tr><th>Quantity</th><td>{getValue(itemDetails.qty)}</td></tr>
                                                <tr><th>Unit</th><td>{getValue(itemDetails.unit)}</td></tr>
                                                <tr><th>Rate</th><td>{getValue(itemDetails.rate)}</td></tr>
                                                <tr><th>GST %</th><td>{getValue(itemDetails.gst)}</td></tr>
                                                <tr><th>Total Amount</th><td>{((Number(itemDetails.qty) || 0) * (Number(itemDetails.rate) || 0) * (1 + (Number(itemDetails.gst) || 0) / 100)).toFixed(2)}</td></tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                {itemDetails.itemNature === 'Non-Consumable Item' && (
                                    <div className="card mb-3">
                                        <div className="card-header fw-bold">ASSET INFORMATION</div>
                                        <div className="card-body">
                                            <table className="table table-sm">
                                                <tbody>
                                                    <tr><th>Capacity Value</th><td>{getValue(itemDetails.capacityValue)}</td></tr>
                                                    <tr><th>Capacity Unit</th><td>{getValue(itemDetails.capacityUnit)}</td></tr>
                                                    <tr><th>Warranty</th><td>{itemDetails.warrantyAvailable === 'Yes' ? 'Yes' : 'No'}</td></tr>
                                                    {itemDetails.warrantyAvailable === 'Yes' && (
                                                        <>
                                                            <tr><th>Warranty Start Date</th><td>{getValue(itemDetails.warrantyStartDate)}</td></tr>
                                                            <tr><th>Warranty End Date</th><td>{getValue(itemDetails.warrantyEndDate)}</td></tr>
                                                        </>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}
                                <div className="card mb-3">
                                    <div className="card-header fw-bold">STOCK MOVEMENT</div>
                                    <div className="card-body">
                                        <table className="table table-sm">
                                            <tbody>
                                                <tr><th>Opening Stock</th><td>{getValue(data.openingStock)}</td></tr>
                                                <tr><th>Received Quantity</th><td>{getValue(data.qtyReceived)}</td></tr>
                                                <tr><th>Closing Stock</th><td>{getValue(data.closingStock)}</td></tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                    <div className="modal-footer d-print-none">
                        <button className="btn btn-secondary" onClick={onClose}>Close</button>
                        <button className="btn btn-primary" onClick={handlePrint}>Print</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
