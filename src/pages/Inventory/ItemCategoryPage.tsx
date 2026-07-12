import { useState } from 'react';
import { useInventoryData } from '../../hooks/useInventoryData';
import { MasterTable } from '../../components/Inventory/MasterTable';

const PRELOADED = [
    { id: 1, code: 'ELEC', name: 'Electrical', desc: 'Electrical items', status: 'Active' },
    { id: 2, code: 'PLUM', name: 'Plumbing', desc: 'Plumbing items', status: 'Active' }
];

export const ItemCategoryPage = () => {
    const { data, add, toggleStatus } = useInventoryData('inv_categories', PRELOADED);
    const [name, setName] = useState('');

    return (
        <div>
            <h3>Item Category</h3>
            <div className="card p-3 mb-3">
                <input className="form-control mb-2" value={name} onChange={e => setName(e.target.value)} placeholder="Category Name" />
                <button className="btn btn-primary" onClick={() => add({ name, code: name.substring(0,4).toUpperCase(), status: 'Active' })}>Add</button>
            </div>
            <MasterTable data={data} columns={[{header:'Code', accessor:'code'}, {header:'Name', accessor:'name'}, {header:'Status', accessor:'status'}]} onEdit={()=>{}} onToggle={toggleStatus} />
        </div>
    );
};
