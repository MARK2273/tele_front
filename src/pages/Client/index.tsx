import React, { useState } from 'react';
import { Table } from '@/stories/Common/Table';
import { clientColumns } from '@/features/client/components/ClientTableColumns';
import { dummyClients } from '@/features/client/data/dummyData';
import { Button, Icon, InputField } from '@/stories/Common';

const ClientPage: React.FC = (
) => {

  const [isVisible, setIsVisible] = useState(false);

  const handleToggle = () => {
    setIsVisible((prev) => !prev);
  };
  return (
    <div className="bg-white rounded-20px border border-solid border-surface p-5">
      <div className={`mb-4 flex flex-wrap items-center gap-4`}>
        <h4 className='text-lg font-bold leading-6 text-blackdark'>My Clients</h4>
        <div className='relative w-full sm:w-360px ml-auto'>
          <InputField type='Search' placeholder='Search' icon='search' iconFirst iconClassName='text-primarygray' inputClass='border-surface' />
        </div>
        <div className='relative'>
          <Button variant='none' title='Filter By' icon={
            <Icon name='dropdownArrow' />
          } className='rounded-lg border-primary border border-solid py-4 px-6'
            onClick={handleToggle}
          />
          {isVisible && (
            <div className='absolute right-0 mt-2 min-w-40 bg-white rounded-lg p-5 border border-solid border-surface shadow-dropdown'>
              <p>Filter</p>
            </div>
          )}
        </div>
      </div>
      <Table data={dummyClients} columns={clientColumns} className="w-full" />
    </div>
  );
};

export default ClientPage;
