import type { Table } from '@tanstack/react-table';
import Icon from '../Icon';
import { InputField } from '../Input';
import Button from '../Button';
import Select from '../Select';

interface PaginationProps<TData> {
  table: Table<TData>;
  className?: string;
}

export const Pagination = <TData,>({
  table,
  className = '',
}: PaginationProps<TData>) => {
  const noOfRowInTable =
    table.getPreFilteredRowModel().rows.length -
    table.getState().pagination.pageSize;
  const options = [
    { value: '10 / Page', label: '10 / Page' },
    { value: '20 / Page', label: '20 / Page' },
    { value: '30 / Page', label: '30 / Page' },
    { value: '40 / Page', label: '40 / Page' },
    { value: '50 / Page', label: '50 / Page' },
  ];

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center">
        <Button
          variant="none"
          onClick={() => table.previousPage()}
          isDisabled={!table.getCanPreviousPage()}
          className="border border-solid border-surface border-r-0 !p-2 rounded-l-md h-10"
          title=""
          icon={
            <Icon
              name="previousArrow"
              className="icon-wrapper w-4 h-4 text-primary"
            />
          }
        />

        <ul className="flex">
          {Array.from({ length: noOfRowInTable })
            .fill(0)
            .map((_, i) => {
              let mid = noOfRowInTable / 2;
              if (i == 0 || i == noOfRowInTable - 1) {
                return (
                  <li className="cursor-pointer px-3 py-1 border border-solid border-surface border-r-0 last:border-r text-primary font-bold h-10 flex items-center justify-center">
                    {i + 1}
                  </li>
                );
              } else if (mid == i) {
                return (
                  <>
                    <li className="cursor-pointer px-3 py-1 border border-solid border-surface border-r-0 last:border-r text-primary font-bold flex items-center justify-center h-10">
                      <span className="inline-block leading-0 relative -top-1">
                        ...
                      </span>
                    </li>

                    <li className="cursor-pointer px-3 py-1 border border-solid border-surface border-r-0 last:border-r text-white font-bold bg-primary h-10 flex items-center justify-center">
                      {i + 1}
                    </li>
                    {/* <li className=''>{i - 1}</li>
                <li className=''>{i}</li>
                <li className=''>{i + 1}</li>
                <li className=''>{i + 2}</li> */}
                    <li className="cursor-pointer px-3 py-1 border border-solid border-surface border-r-0 last:border-r text-primary font-bold h-10 flex items-center justify-center">
                      <span className="inline-block leading-0 relative -top-1">
                        ...
                      </span>
                    </li>
                  </>
                );
              }
            })}
        </ul>
        <Button
          variant="none"
          onClick={() => table.nextPage()}
          isDisabled={!table.getCanNextPage()}
          className="border border-solid border-surface border-l-0 !p-2 rounded-r-md h-10"
          title=""
          icon={
            <Icon
              name="nextArrow"
              className="icon-wrapper w-4 h-4 text-primary"
            />
          }
        />
      </div>
      <div className="flex items-center gap-2">
        {/* <select
          value={table.getState().pagination.pageSize}
          onChange={(e) => {
            table.setPageSize(Number(e.target.value));
          }}
          className="px-1 py-1 text-sm text-primarygray border border-surface rounded h-[34px]"
        >
          {[10, 20, 30, 40, 50].map((pageSize) => (
            <option key={pageSize} value={pageSize}>
              {pageSize} / page
            </option>
          ))}
        </select> */}
        <Select
          options={options}
          placeholder="10 / Page"
          StylesConfig={{
            control: () => ({
              borderRadius: '6px',
              minHeight: '40px',
            }),
            singleValue: () => ({
              fontSize: '14px',
            }),
            menu: () => ({
              borderRadius: '6px',
            }),
            option: () => ({
              fontSize: '14px',
              padding: '8px 12px',
            }),
          }}
        />
        <div className="flex items-center gap-1">
          <span className="text-sm font-normal leading-18px text-blackdark">
            Go to
          </span>
          <InputField
            type="text"
            inputClass="py-1.5 px-2 !rounded min-h-10"
            parentClassName="w-16"
          />
        </div>
      </div>
    </div>
  );
};
