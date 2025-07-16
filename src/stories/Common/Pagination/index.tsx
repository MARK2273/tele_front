import type { Table } from '@tanstack/react-table';
import Icon from '../Icon';
import { InputField } from '../Input';

interface PaginationProps<TData> {
  table: Table<TData>;
  className?: string;
}

export const Pagination = <TData,>({
  table,
  className = '',
}: PaginationProps<TData>) => {
  const noOfRowInTable = (table.getPreFilteredRowModel().rows.length - table.getState().pagination.pageSize)
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="px-3 py-1 text-sm border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          title="Go to previous page"
        >
          <Icon name='previousArrow' />
        </button>

        <div className=' w-full flex gap-1'>
          {Array.from({ length: noOfRowInTable }).fill(0).map((_, i) => {
            let mid = noOfRowInTable / 2
            if (i == 0 || i == noOfRowInTable - 1) {
              return <div className='flex'>{i + 1}</div>
            } else if (mid == i) {
              return <>
                <div className='flex'>...</div>

                <div className='flex'>{i - 2}</div>
                <div className='flex'>{i - 1}</div>
                <div className='flex'>{i}</div>
                <div className='flex'>{i + 1}</div>
                <div className='flex'>{i + 2}</div>

                <div className='flex'>...</div>
              </>
            }
          })}

        </div>
        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="px-3 py-1 text-sm border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          title="Go to next page"
        >
          <Icon name='nextArrow' />
        </button>
      </div>
      <div className="flex items-center gap-2">
        <select
          value={table.getState().pagination.pageSize}
          onChange={(e) => {
            table.setPageSize(Number(e.target.value));
          }}
          className="px-2 py-1 text-sm border border-surface rounded"
        >
          {[10, 20, 30, 40, 50].map((pageSize) => (
            <option key={pageSize} value={pageSize}>
              {pageSize} / page
            </option>
          ))}
        </select>
        <div className='flex items-center gap-1'>
          <span className='text-sm font-normal leading-18px text-blackdark'>Go to</span>
          <InputField type='text' inputClass='py-1 px-2 border-surface !rounded' parentClassName='w-14' />
        </div>
      </div>
    </div>
  );
};
