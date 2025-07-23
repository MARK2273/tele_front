import type { ColumnDef } from '@tanstack/react-table';
import type { Appointment } from '@/features/appointment/types';
import { StatusBadge } from '@/features/appointment/component/StatusBadge';
import CheckboxField from '@/stories/Common/CheckBox';
import AppointmentAction from './AppointmentAction';

export const AppointmentTableColumns: ColumnDef<Appointment>[] = [
    {
        accessorKey: 'select',
        header: '',
        cell: () => (
            <div className=''>
                <CheckboxField id='select' label="" className='border-primarylight' />
            </div>
        ),
        enableSorting: false,
    },
    {
        accessorKey: 'therapistname',
        header: 'Therapist Name',
        cell: ({ row }) => (
            <>{row.getValue('therapistname')}</>
        ),
    },
    {
        accessorKey: 'therapyname',
        header: 'Therapy Name',
        cell: ({ row }) => (
            <>{row.getValue('therapyname')}</>
        ),
    },
    {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ row }) => (
            <>{row.getValue('date')}</>
        ),
    },
    {
        accessorKey: 'time',
        header: 'Time',
        cell: ({ row }) => (
            <>
                {row.getValue('time')}
            </>
        ),
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => <StatusBadge status={row.getValue('status')} />,
    },
    {
        accessorKey: 'sessiontype',
        header: 'Session Type',
        cell: ({ row }) => (
            <>
                {row.getValue('sessiontype')}
            </>
        ),
    },
    {
        accessorKey: 'action',
        header: 'Action',
        cell: () => (<AppointmentAction />),
    },
];
