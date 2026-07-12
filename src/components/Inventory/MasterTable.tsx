interface Column {
    header: string;
    accessor: string;
}

interface MasterTableProps {
    data: any[];
    columns: Column[];
    onEdit: (item: any) => void;
    onToggle: (id: number) => void;
}

export const MasterTable = ({ data, columns, onEdit, onToggle }: MasterTableProps) => {
    return (
        <table className="table table-hover shadow-sm bg-white">
            <thead className="table-light">
                <tr>
                    {columns.map(c => <th key={c.accessor}>{c.header}</th>)}
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {data.map(item => (
                    <tr key={item.id}>
                        {columns.map(c => <td key={c.accessor}>{item[c.accessor]}</td>)}
                        <td>
                            <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(item)}>Edit</button>
                            <button className={`btn btn-sm ${item.status === 'Active' ? 'btn-outline-danger' : 'btn-outline-success'}`} onClick={() => onToggle(item.id)}>
                                {item.status === 'Active' ? 'Deactivate' : 'Activate'}
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};
