import { Button, Icon, InputField } from '@/stories/Common';
import { Table } from '@/stories/Common/Table';
import { dummyappointments } from '@/features/appointment/data/dummyData';
import clsx from 'clsx';
import { useState } from 'react';
import appointmentManagement from '@/features/appointment/hooks';
import AppointmentDetailsModal from '@/features/appointment/component/AppointmentDetailsModal';
import { ROUTES } from '@/constants/routePath';
import { useNavigate } from 'react-router-dom';

const Appointment = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { columns, openAppointmentDetailModal, setOpenAppointmentDetailModal } =
    appointmentManagement();

  const handleToggle = () => {
    setIsVisible((prev) => !prev);
  };

  const [activeTab, setActiveTab] = useState('All');

  const tabs = [
    { label: 'All', count: null },
    { label: 'Upcoming', count: 2 },
    { label: 'Completed', count: 9 },
    { label: 'Cancelled', count: 3 },
  ];
  const navigate = useNavigate();

  return (
    <>
      <div className="bg-white rounded-20px border border-solid border-surface p-5">
        <div className="flex items-center flex-wrap gap-5 mb-5">
          <h3 className="text-lg font-bold leading-6 text-blackdark">
            My Appointments
          </h3>
          <div className="relative w-full sm:w-360px ml-auto">
            <InputField
              type="Search"
              placeholder="Search"
              icon="search"
              iconFirst
              iconClassName="text-primarygray"
            />
          </div>
          <div className="relative">
            <Button
              variant="none"
              title="Filter By"
              icon={<Icon name="dropdownArrow" />}
              className="rounded-lg border-primary border border-solid py-4 px-6"
              onClick={handleToggle}
            />
            {isVisible && (
              <div className="absolute right-0 mt-2 min-w-40 bg-white rounded-lg p-5 border border-solid border-surface shadow-dropdown">
                <p>Filter</p>
              </div>
            )}
          </div>
          <Button
            variant="filled"
            title="Book an Appointment"
            icon={<Icon name="plus" />}
            isIconFirst
            className="rounded-lg"
            onClick={() => navigate(ROUTES.BOOK_APPOINTMENT.path)}
          />
        </div>
        <div className="bg-Gray p-1.5 rounded-10px inline-flex items-center gap-2.5 mb-5">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.label;
            return (
              <Button
                variant={`${isActive ? 'filled' : 'none'}`}
                key={tab.label}
                onClick={() => setActiveTab(tab.label)}
                title={`${tab.label} ${tab.count !== null ? `(${String(tab.count).padStart(2, '0')})` : ''}`}
                className={clsx(
                  'rounded-md py-2.5 px-4 text-base font-semibold',
                  isActive
                    ? ''
                    : 'bg-white border border-surface text-primarygray'
                )}
              />
            );
          })}
        </div>
        <Table data={dummyappointments} columns={columns} className="w-full" />
      </div>

      {openAppointmentDetailModal && (
        <AppointmentDetailsModal
          isOpen={openAppointmentDetailModal}
          onClose={() => setOpenAppointmentDetailModal(false)}
          closeButton={true}
        />
      )}
    </>
  );
};

export default Appointment;
