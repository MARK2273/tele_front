import React from 'react';
import { Table } from '@/stories/Common/Table';
import { clientColumns } from '@/features/client/components/ClientTableColumns';
import { dummyClients } from '@/features/client/data/dummyData';
import { InputField } from '@/stories/Common';

const ClientPage: React.FC = (
) => {
  return (
    <div className="">
      <div className={`mb-4`}>
        <div className='relative w-full sm:w-360px'>
          <InputField type='search' placeholder='Search...' />
        </div>
      </div>
      <Table data={dummyClients} columns={clientColumns} className="w-full" />
    </div>
  );
};

export default ClientPage;
