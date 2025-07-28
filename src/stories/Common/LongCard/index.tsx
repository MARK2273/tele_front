import { Dot } from 'lucide-react';
import { memo } from 'react';
import EditIcon from '../../../assets/svg/EditIcon.svg';
import { Button, Image } from '@/stories/Common';

interface CardProps {
    data: CardData;
    isEnd?: boolean;
    isEditable?: boolean;
    isChild?: boolean;
    onEdit?: () => void;
}

interface CardData {
    logo?: string;
    title: string;
    subTitle?: string;
    location?: string;
    date?: string;
    relatedEvents?: CardData[];
}

const LongCard = memo<CardProps>(
    ({ data, isEnd = false, isEditable = false, isChild = false, onEdit }) => {
        const { logo, title, subTitle, location, date, relatedEvents } = data;

        return (
            <div
                className={`py-3 flex relative ${!isEnd && !isChild ? 'border-b border-gray-200' : ''}`}
            >
                {logo && (
                    <div className="w-14 h-14 flex-shrink-0">
                        <Image
                            imgPath={logo}
                            className={'w-full h-full object-cover rounded'}
                            alt={`${title} logo`}
                        />
                    </div>
                )}

                <div className="w-full ml-3">
                    <h3 className="font-semibold text-gray-900 text-base">{title}</h3>
                    {subTitle && <p className="text-sm text-gray-700">{subTitle}</p>}
                    {date && <p className="text-xs text-gray-500">{date}</p>}
                    {location && <p className="text-xs text-gray-500">{location}</p>}

                    {relatedEvents && relatedEvents?.length > 0 && (
                        <div className="mt-3">
                            {relatedEvents?.map((eventData, index) => (
                                <div key={`${eventData.title}-${index}`} className="flex">
                                    <div className="w-2.5 mr-2.5 flex justify-center">
                                        <div className="flex flex-col items-center">
                                            <Dot size={32} className="text-gray-500" />
                                            <div
                                                className={`w-0.5 h-full pt-2 ${index < relatedEvents.length - 1 ? 'border-l border-gray-300' : ''}`}
                                            />
                                        </div>
                                    </div>
                                    <LongCard
                                        data={eventData}
                                        isEditable={false}
                                        isEnd={index === relatedEvents.length - 1}
                                        isChild={true}
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {isEditable && (
                    <Button
                        onClick={onEdit}
                        variant="none"
                        className="absolute p-0 rounded-md right-3  top-[-10px] transition-colors cursor-pointer"
                        aria-label={`Edit ${title}`}
                        title=""
                        icon={
                            <Image
                                imgPath={EditIcon}
                                alt="Edit icon"
                                className="w-[40px] h-[40px]"
                            />
                        }
                    />
                )}
            </div>
        );
    }
);

export default LongCard;
