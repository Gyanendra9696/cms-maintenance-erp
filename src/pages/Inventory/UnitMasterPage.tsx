import { useInventoryData } from '../../hooks/useInventoryData';
import { MasterTable } from '../../components/Inventory/MasterTable';

export const UnitMasterPage = () => {
    const { data, toggleStatus } = useInventoryData('inv_units', [{id:1, code:'NOS', name:'Numbers', short:'Nos', status:'Active'}]);
    return (
        <div>
            <h3>Unit Master</h3>
            <MasterTable data={data} columns={[{header:'Code', accessor:'code'}, {header:'Name', accessor:'name'}, {header:'Short', accessor:'short'}]} onEdit={()=>{}} onToggle={toggleStatus} />
        </div>
    );
};
