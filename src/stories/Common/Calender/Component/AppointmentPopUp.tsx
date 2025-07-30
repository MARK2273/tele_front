import React, { memo, useEffect, useRef } from 'react';
import moment from 'moment-timezone';

import Button from '../../Button';
import { LucideClock, X } from 'lucide-react';
import type { AppointmentDetailsPopupProps } from '../types';

export const AppointmentDetailsPopup: React.FC<AppointmentDetailsPopupProps> =
  memo(({ appointment, onClose, position, timeZone = moment.tz.guess() }) => {
    const { title, client, startTime, endTime, type } = appointment;
    const timeRange = `${moment.tz(startTime, timeZone).format('hh:mm A')} – ${moment.tz(endTime, timeZone).format('hh:mm A')}`;

    return (
      <div
        style={{ ...position }}
        className="absolute  z-[9999]   bg-white rounded-10px shadow-xl w-[350px] space-y-2  flex flex-col justify-between items-stretch  border border-gray-200 "
      >
        <div className="flex justify-between items-center mb-3  p-3.5 border-b border-b-gray-300">
          <h2 className="text-[18px] font-bold text-gray-700">
            Appointment Details
          </h2>
          <Button
            variant="none"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 bg-gray-200   rounded-full"
            icon={<X className="!p-0" />}
          />
        </div>
        <div className="p-3.5">
          <p className="text-primary text-sm py-2 font-semibold mb-2">
            {type} Appointment
          </p>

          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-full bg-gray-300" />
            <span className="text-sm text-gray-800">{client}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
            <span>
              <LucideClock className="bg-primary rounded-full text-white" />
            </span>
            <span>{timeRange}</span>
          </div>
        </div>
        <Button
          variant="none"
          title="View Full Details"
          className="bg-primary p-3.5 m-3.5 rounded-10px hover:bg-primary text-white text-sm rounded px-4 "
        />
      </div>
    );
  });
