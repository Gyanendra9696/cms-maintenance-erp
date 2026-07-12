import React from 'react';
import { useFieldArray, useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useGRNData } from '../../hooks/useGRNData';

const schema = yup.object({
  vendor: yup.string().required('Vendor is required'),
  invoiceNumber: yup.string().required('Invoice Number is required'),
  invoiceDate: yup.string().required('Invoice Date is required'),
  grnDate: yup.string().required('GRN Date is required'),
  items: yup.array().of(yup.object({
    itemId: yup.string().required(),
    itemName: yup.string().required(),
    brand: yup.string().nullable(),
    unit: yup.string().required(),
    qty: yup.number().positive().required(),
    rate: yup.number().positive().required(),
    gst: yup.number().min(0).required(),
    itemNature: yup.string().required(),
    capacityValue: yup.string().when('itemNature', { is: 'Non-Consumable Item', then: (s) => s.required() }),
    capacityUnit: yup.string().when('itemNature', { is: 'Non-Consumable Item', then: (s) => s.required() }),
    warrantyAvailable: yup.string().when('itemNature', { is: 'Non-Consumable Item', then: (s) => s.required() }),
    warrantyStartDate: yup.string().when(['itemNature', 'warrantyAvailable'], { is: (nature: string, w: string) => nature === 'Non-Consumable Item' && w === 'Yes', then: (s) => s.required() }),
    warrantyEndDate: yup.string().when(['itemNature', 'warrantyAvailable', 'warrantyStartDate'], { 
        is: (nature: string, w: string, start: string) => nature === 'Non-Consumable Item' && w === 'Yes' && !!start, 
        then: (s) => s.required().test('greaterThanStart', 'Must be after Start Date', (val, ctx) => val > ctx.parent.warrantyStartDate)
    }),
  })).min(1).required()
});

export const CreateGoodsReceipt = () => {
    const { addGRN } = useGRNData();
    const navigate = useNavigate();
    const { register, control, handleSubmit } = useForm({
        resolver: yupResolver(schema),
        defaultValues: { items: [{ itemId: '1', itemName: '', brand: '', unit: 'Nos', qty: 1, rate: 100, gst: 18, itemNature: 'Consumable Item' }] }
    });
    const { fields, append, remove } = useFieldArray({ control, name: 'items' });
    const items = useWatch({ control, name: 'items', defaultValue: [] });

    const onSubmit = (data: any) => {
        console.log("onSubmit DATA", data);
        try {
            console.log("Calling addGRN");
            addGRN({ vendor: data.vendor, invoiceNumber: data.invoiceNumber, invoiceDate: data.invoiceDate, grnDate: data.grnDate }, data.items);
            alert('GRN Created Successfully');
            navigate('/store/goods-receipt');
        } catch (e) {
            console.error("CRITICAL ERROR during addGRN:", e);
        }
    };

    const onError = (errors: any) => {
        console.group("Detailed Validation Errors:");
        Object.keys(errors).forEach(path => {
            const error = errors[path];
            // If it's the items array, log individual item errors
            if (path === 'items' && Array.isArray(error)) {
                error.forEach((itemError, index) => {
                    if (itemError) {
                        Object.keys(itemError).forEach(field => {
                            const fieldPath = `items[${index}].${field}`;
                            const errorMessage = itemError[field].message;
                            console.log(`Path: ${fieldPath}`);
                            console.log(`Error Message: ${errorMessage}`);
                            console.log(`Visible: ${document.querySelector(`[name="${fieldPath}"]`) !== null}`);
                        });
                    }
                });
            } else {
                console.log(`Path: ${path}`);
                console.log(`Error Message: ${error.message}`);
                console.log(`Visible: ${document.querySelector(`[name="${path}"]`) !== null}`);
            }
        });
        console.groupEnd();
        alert("Detailed validation report printed to console.");
    };

    return (
        <form onSubmit={handleSubmit(onSubmit, onError)} className="container-fluid p-4">
            <div className="card shadow-sm mb-4">
                <div className="card-header bg-white"><h4>Vendor Information</h4></div>
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-3"><label>Vendor *</label><input {...register('vendor')} className="form-control" /></div>
                        <div className="col-md-3"><label>PO No</label><input {...register('invoiceNumber')} className="form-control" /></div>
                        <div className="col-md-2"><label>Invoice No *</label><input {...register('invoiceNumber')} className="form-control" /></div>
                        <div className="col-md-2"><label>Invoice Date *</label><input type="date" {...register('invoiceDate')} className="form-control" /></div>
                        <div className="col-md-2"><label>GRN Date *</label><input type="date" {...register('grnDate')} className="form-control" /></div>
                    </div>
                </div>
            </div>

            <div className="card shadow-sm mb-4">
                <div className="card-header bg-white"><h4>Item Details</h4></div>
                <div className="card-body">
                    <table className="table table-bordered">
                        <thead>
                            <tr><th>Item Name</th><th>Brand</th><th>Nature</th><th>Qty</th><th>Rate</th><th>GST%</th><th>Total</th><th></th></tr>
                        </thead>
                        <tbody>
                            {fields.map((field: any, index: number) => (
                                <React.Fragment key={field.id}>
                                    <tr>
                                        <td><input {...register(`items.${index}.itemName`)} className="form-control" placeholder="Name" /></td>
                                        <td><input {...register(`items.${index}.brand`)} className="form-control" placeholder="Brand" /></td>
                                        <td>
                                            <div className="form-check">
                                                <input className="form-check-input" type="radio" value="Consumable Item" {...register(`items.${index}.itemNature`)} defaultChecked />
                                                <label className="form-check-label">Consumable</label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="radio" value="Non-Consumable Item" {...register(`items.${index}.itemNature`)} />
                                                <label className="form-check-label">Non-Consumable</label>
                                            </div>
                                        </td>
                                        <td><input type="number" {...register(`items.${index}.qty`)} className="form-control" /></td>
                                        <td><input type="number" {...register(`items.${index}.rate`)} className="form-control" /></td>
                                        <td><input type="number" {...register(`items.${index}.gst`)} className="form-control" /></td>
                                        <td>{(Number(items[index]?.qty || 0) * Number(items[index]?.rate || 0) * (1 + Number(items[index]?.gst || 0)/100)).toFixed(2)}</td>
                                        <td><button type="button" onClick={() => remove(index)} className="btn btn-danger btn-sm">X</button></td>
                                    </tr>
                                    {items[index]?.itemNature === 'Non-Consumable Item' && (
                                        <tr>
                                            <td colSpan={7}>
                                                <div className="card mt-2">
                                                    <div className="card-header">Asset Details</div>
                                                    <div className="card-body">
                                                        <div className="row">
                                                            <div className="col-md-3"><label>Capacity Value *</label><input {...register(`items.${index}.capacityValue`)} className="form-control" /></div>
                                                            <div className="col-md-3"><label>Capacity Unit *</label>
                                                                <select {...register(`items.${index}.capacityUnit`)} className="form-select">
                                                                    {['TR', 'HP', 'KW', 'KVA', 'LPH', 'Ton', 'CFM', 'Litre', 'Kg', 'Meter'].map(u => <option key={u} value={u}>{u}</option>)}
                                                                </select>
                                                            </div>
                                                            <div className="col-md-3"><label>Warranty Available *</label>
                                                                <div className="form-check"><input type="radio" value="No" {...register(`items.${index}.warrantyAvailable`)} defaultChecked /><label>No</label></div>
                                                                <div className="form-check"><input type="radio" value="Yes" {...register(`items.${index}.warrantyAvailable`)} /><label>Yes</label></div>
                                                            </div>
                                                            {items[index]?.warrantyAvailable === 'Yes' && (
                                                                <>
                                                                    <div className="col-md-3"><label>Warranty Start Date *</label><input type="date" {...register(`items.${index}.warrantyStartDate`)} className="form-control" /></div>
                                                                    <div className="col-md-3"><label>Warranty End Date *</label><input type="date" {...register(`items.${index}.warrantyEndDate`)} className="form-control" /></div>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                    <button type="button" onClick={() => append({ itemId: `ITEM-${Date.now()}`, itemName: '', brand: '', unit: 'Nos', qty: 1, rate: 0, gst: 0, itemNature: 'Consumable Item' })} className="btn btn-secondary">Add Item</button>
                </div>
            </div>

            <div className="text-end">
                <button type="submit" className="btn btn-primary btn-lg">Save GRN</button>
            </div>
        </form>
    );
};
