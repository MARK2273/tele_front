import { Dot } from 'lucide-react';
import React, { FC, memo } from 'react';
import DeleteIcon from '../../../assets/svg/Close.svg';
import EditIcon from '../../../assets/svg/EditIcon.svg';
import { Button, Image } from '@/stories/Common';
import type { GetAllTherapistExperienceResponseType } from '@/api/types.ts';
import { getMonthNameByMonthNumber, getWorkedDuration } from '@/api/utils';

interface CardProps {
  data: GetAllTherapistExperienceResponseType;
  isEnd?: boolean;
  onEdit?: (experience_id) => void;
  onDelete?: (experience_id) => void;
}

const LongCard: FC<CardProps> = memo(
  ({ data, isEnd = false, onEdit, onDelete }) => {
    const { organization, location, experiences } = data;

    return (
      <div
        className={`py-3 flex relative ${!isEnd ? 'border-b border-gray-200' : ''}`}
      >
        {experiences.length > 1 ? (
          <div className="w-full">
            <h3 className="font-semibold text-gray-900 text-base">
              {organization}
            </h3>
            <p className="text-xs text-gray-500">
              {getWorkedDuration(experiences)}
            </p>
            {location && <p className="text-xs text-gray-500">{location}</p>}
            {experiences.map((item, index) => {
              const {
                designation,
                start_month,
                start_year,
                end_month,
                end_year,
              } = item;

              return (
                <React.Fragment key ={index}>
                  <div className="absolute right-3 flex gap-10">
                    <Button
                      onClick={() => onEdit(item.id)}
                      variant="none"
                      className="absolute p-0 rounded-md right-3  top-[-10px] transition-colors cursor-pointer"
                      aria-label={`Edit ${organization}`}
                      title=""
                      icon={
                        <Image
                          imgPath={EditIcon}
                          alt="Edit icon"
                          className="w-[40px] h-[40px]"
                        />
                      }
                    />

                    <Button
                      onClick={() => onDelete(experiences[0].id)}
                      variant="none"
                      className="absolute p-0 rounded-md right-3  top-[-10px] transition-colors cursor-pointer"
                      aria-label={`Edit ${organization}`}
                      title=""
                      icon={
                        <Image
                          imgPath={DeleteIcon}
                          alt="Delete icon"
                          className="w-[40px] h-[40px]"
                        />
                      }
                    />
                  </div>
                  <div
                    key={item.id ?? `${designation}-${index}`}
                    className="flex"
                  >
                    <div className="w-2.5 mr-2.5 flex justify-center">
                      <div className="flex flex-col items-center">
                        <Dot size={32} className="text-gray-500" />
                        <div
                          className={`w-0.5 h-full pt-2 ${
                            index < experiences.length - 1
                              ? 'border-l border-gray-300'
                              : ''
                          }`}
                        />
                      </div>
                    </div>
                    <div className="mb-2">
                      <h3 className="font-semibold text-gray-900 text-base">
                        {designation}
                      </h3>
                      <p className="text-sm text-gray-700">
                        {`${getMonthNameByMonthNumber(start_month)} ${start_year} - ${
                          !end_year
                            ? 'Present'
                            : `${getMonthNameByMonthNumber(end_month)} ${end_year}`
                        }`}
                      </p>
                      <p className="text-xs text-gray-500">
                        {getWorkedDuration(item)}
                      </p>
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        ) : (
          <>
            <div className="absolute top-[-10px] right-3 flex gap-6">
              <Button
                onClick={() => onEdit(experiences[0].id)}
                variant="none"
                className="absolute p-0 rounded-md right-3  top-[-10px] transition-colors cursor-pointer"
                aria-label={`Edit ${organization}`}
                title=""
                icon={
                  <Image
                    imgPath={EditIcon}
                    alt="Edit icon"
                    className="w-[40px] h-[40px]"
                  />
                }
              />
              <br />
              <Button
                onClick={() => onDelete(experiences[0].id)}
                variant="none"
                className="absolute p-0 rounded-md right-3  top-[-10px] transition-colors cursor-pointer"
                aria-label={`Edit ${organization}`}
                title=""
                icon={
                  <Image
                    imgPath={DeleteIcon}
                    alt="Delete icon"
                    className="w-[40px] h-[40px]"
                  />
                }
              />
            </div>
            <div className="w-full ml-3">
              <h3 className="font-semibold text-gray-900 text-base">
                {experiences[0].designation}
              </h3>
              <p className="text-sm text-gray-700">{organization}</p>
              <p className="text-sm text-gray-700">
                {`${getMonthNameByMonthNumber(experiences[0].start_month)} ${experiences[0].start_year} - ${
                  !experiences[0].end_year
                    ? 'Present'
                    : `${getMonthNameByMonthNumber(experiences[0].end_month)} ${experiences[0].end_year}`
                }`}
              </p>
              <p className="text-xs text-gray-500">
                {getWorkedDuration(experiences)}
              </p>
              {location && <p className="text-xs text-gray-500">{location}</p>}
            </div>
          </>
        )}
      </div>
    );
  }
);

export default LongCard;
