import { useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from '@tanstack/react-table';
import { Pagination } from '@/stories/Common/Pagination';
import clsx from 'clsx';
import Icon from '../Icon';

interface TableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  // searchPlaceholder?: string;
  searchableColumns?: string[];
  parentClassName?: string;
  className?: string;
  tableClassName?: string;
  theadClassName?: string;
  thClassName?: string;
  tdClassName?: string;
  pagination?: boolean;
}

export const Table = <TData,>({
  data,
  columns,
  // searchPlaceholder = 'Search...',
  parentClassName,
  className,
  tableClassName,
  theadClassName,
  thClassName,
  tdClassName,
  pagination = true,
}: TableProps<TData>) => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  // const [globalFilter, setGlobalFilter] = useState('');

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    // onGlobalFilterChange: setGlobalFilter,
    state: {
      sorting,
      columnFilters,
      // globalFilter,
    },
  });

  return (
    <div className={clsx('w-full ${className}', parentClassName)}>
      {/* <div className={`mb-4`}>
        <input
          type="text"
          value={globalFilter ?? ''}
          onChange={(e) => setGlobalFilter(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div> */}
      <div className={clsx("w-full bg-white overflow-x-auto", className)}>
        <table className={clsx("w-full", tableClassName)}>
          <thead className={clsx("rounded-10px bg-Gray outline outline-solid outline-surface -outline-offset-1", theadClassName)}>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className=''>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className={clsx("px-2.5 py-2.5 text-base font-bold leading-22px text-blackdark text-left cursor-pointer whitespace-nowrap first:rounded-l-10px last:rounded-r-10px ",
                      thClassName,
                      header.column.columnDef.meta?.headerClassName || ''
                    )}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className={clsx("flex items-center gap-2",
                      header.column.columnDef.meta?.sortingThClassName || ''
                    )}>
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {header.column.getCanSort()
                        ? {
                          asc: <Icon name="ascSorting" />,
                          desc: <Icon name="descSorting" />,
                          default: <Icon name="sorting" />
                        }[header.column.getIsSorted() || 'default'] ||
                        null
                        : null}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="even:bg-surfacelight hover:bg-surface">
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={clsx("px-2.5 py-3.5 text-sm font-normal leading-18px text-blackdark whitespace-nowrap",
                      tdClassName,
                      cell.column.columnDef.meta?.cellClassName || ''
                    )}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {pagination && data.length > 0 && (
        <>
          <div className='flex items-center gap-2 mt-4'>
            <span className='text-sm font-normal leading-18px text-blackdark'>Total {table.getPreFilteredRowModel().rows.length} items </span>
            <Pagination table={table} />
          </div>
        </>
      )}
    </div>
  );
};
