import React from 'react';
import type { DashboardCardProps } from '../types';
import clsx from 'clsx';
import { Button, Icon, Image } from '@/stories/Common';
import Slider12 from '@/assets/images/slider12.png';

export const DashboardCard: React.FC<DashboardCardProps> = ({
  className = '',
}) => {
  return (
    <div
      className={clsx('bg-white rounded-2xl border border-solid border-surface p-3.5', className)}
    >
      <div className="flex items-center justify-between pb-3.5 border-b border-solid border-surface">
        <div className='flex items-center gap-2.5'>
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <Image
              imgPath={Slider12}
              alt=""
              imageClassName="rounded-full object-cover object-center w-full h-full"
              className="w-full h-full bg-surface"
              initialClassName="!text-base"
            />
          </div>
          <div className='flex flex-col gap-1'>
            <h5 className='text-base font-bold leading-22px text-blackdark'>Dr. Jane Smith</h5>
            <p className='text-sm font-normal leading-18px text-primarygray'>Mental Health</p>
          </div>
        </div>
        <div className='h-9 w-9 flex items-center justify-center bg-surface rounded-full'>
          <Icon name='eye' />
        </div>
      </div>
      <ul className='mt-3.5 flex-col flex gap-2.5 pb-3.5 border-b border-solid border-surface'>
        <li className='flex items-start gap-1.5'>
          <Icon name='calendar' className='text-primary' />
          <span className='text-sm font-medium text-blackdark leading-18px'>July 5, 2025, 10:30 AM</span>
        </li>
        <li className='flex items-start gap-1.5'>
          <Icon name='calendar' className='text-primary' />
          <span className='text-sm font-medium text-blackdark leading-18px'>4396 Little Harbor, New Lincolnville 22607</span>
        </li>
      </ul>
      <div className='flex items-center gap-2.5 mt-3.5'>
        <Button
          variant='filled'
          title='Reschedule'
          parentClassName='w-2/3'
          className='w-full rounded-lg !font-bold min-h-50px'
          icon={
            <Icon name='reschedule' />
          }
          isIconFirst
        />
        <Button
          variant='none'
          title='Cancel'
          parentClassName='w-1/3'
          className='w-full border border-solid border-red text-red rounded-lg !font-bold'
          icon={
            <Icon name='close' />
          }
          isIconFirst
        />
      </div>
      <div className='mt-3.5'>
        <Button
          variant='none'
          title='reschedule'
          parentClassName='w-full'
          className='w-full border border-solid border-surface text-blackdark rounded-lg !font-bold'
          icon={
            <Icon name='reschedule' />
          }
          isIconFirst
        />
      </div>
    </div>
  );
};
