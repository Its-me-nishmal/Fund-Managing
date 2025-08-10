import React, { useState, useMemo } from 'react';

type SortDirection = 'asc' | 'desc';

export interface TableColumn<T> {
  header: string;
  accessor: keyof T;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
}

const SortIcon = ({ direction }: { direction: SortDirection | null }) => {
    if (!direction) return <span className="text-gray-400">↕</span>;
    return direction === 'asc' ? <span className="text-primary">↑</span> : <span className="text-primary">↓</span>;
};

const Table = <T extends { id: string }>({ columns, data }: TableProps<T>) => {
  const [sortColumn, setSortColumn] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const handleSort = (columnAccessor: keyof T) => {
    if (sortColumn === columnAccessor) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(columnAccessor);
      setSortDirection('asc');
    }
  };

  const sortedData = useMemo(() => {
    if (!sortColumn) return data;
    
    return [...data].sort((a, b) => {
      const aValue = a[sortColumn];
      const bValue = b[sortColumn];

      if (aValue === undefined || bValue === undefined) return 0;

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
      }
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortDirection === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      }
      return 0;
    });
  }, [data, sortColumn, sortDirection]);

  return (
    <div className="overflow-x-auto bg-white/30 dark:bg-dark-card/30 rounded-lg shadow-md">
      <table className="w-full text-sm text-left text-gray-600 dark:text-gray-300">
        <thead className="text-xs text-gray-700 uppercase bg-gray-100/50 dark:bg-gray-700/50 dark:text-gray-300">
          <tr>
            {columns.map((col) => (
              <th key={String(col.accessor)} scope="col" className="px-6 py-3 font-heading">
                <div 
                    className={`flex items-center ${col.sortable ? 'cursor-pointer' : ''}`}
                    onClick={() => col.sortable && handleSort(col.accessor)}
                >
                  {col.header}
                  {col.sortable && <span className="ml-2"><SortIcon direction={sortColumn === col.accessor ? sortDirection : null} /></span>}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((item, index) => (
            <tr key={item.id} className="border-b dark:border-gray-700 hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
              {columns.map((col) => (
                <td key={String(col.accessor)} className="px-6 py-4">
                  {col.render ? col.render(item) : String(item[col.accessor])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
