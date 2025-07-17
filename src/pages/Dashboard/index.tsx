import { Button, Icon } from '@/stories/Common';
import {
  useDashboard,
  DashboardCard,
} from '../../features/dashboard';
import { SectionLoader } from '@/stories/Common/Loader/Spinner';

const Dashboard = () => {
  const { users, stats, isLoading, error, handleUserClick } = useDashboard();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <SectionLoader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Error loading dashboard
          </h2>
          <p className="text-gray-600">Please try again later.</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            No data available
          </h2>
          <p className="text-gray-600">Dashboard data is not available.</p>
        </div>
      </div>
    );
  }

  return (
    <div className='relative flex flex-col gap-5'>
      <div className='flex items-center gap-4 flex-wrap'>
        <h5 className='text-lg font-bold text-blackdark'>Upcoming Appointments</h5>
        <div className='ml-auto border border-solid border-yellow rounded-10px bg-yellowlight flex items-center gap-2.5 p-2.5'>
          <div className='flex items-center gap-2.5'>
            <Icon name='warning' className='text-yellow' />
            <span className='text-base font-normal text-blackdark'>Complete your pending steps.</span>
          </div>
          <div className='bg-blackdark rounded-md text-white text-sm font-normal py-1 px-2'>
            <span>Pending Step 1 / <b>2</b></span>
          </div>
        </div>
        <Button variant='filled' title='Book an Appointment'
          icon={
            <Icon name='plus' />
          }
          isIconFirst
          className='rounded-lg'
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <DashboardCard title={''} value={''} />
        <DashboardCard title={''} value={''} />
        <DashboardCard title={''} value={''} />
        <DashboardCard title={''} value={''} />
      </div>
      <div className='bg-white border border-solid border-surface rounded-20px p-5'>
        <div className='flex flex-col gap-5'>
          <div className='flex items-center gap-2.5'>
            <Icon name='todotimer' className='text-yellow' />
            <h5 className='text-lg font-bold text-blackdark leading-6'>To Do List</h5>
          </div>
          <div className='flex flex-col gap-2.5 items-center'>
            <Icon name='todolist' className='text-primarygray' />
            <span className='text-base font-normal text-primarygray leading-22px'>You don’t have any to do task.</span>
          </div>
        </div>
      </div>
      <div className='bg-white border border-solid border-surface rounded-20px p-5'>
        <div className='flex items-center gap-2.5 mb-5'>
          <Icon name='heart' className='text-blue' />
          <h5 className='text-lg font-bold text-blackdark leading-6'>My Mental Wellness Hub</h5>
        </div>
        <div className='flex gap-5'>
          <div className='w-2/4 bg-purplelight px-3.5 py-5 rounded-10px'>

          </div>
          <div className='w-2/4 bg-Greenlight px-3.5 py-5 rounded-10px'>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
