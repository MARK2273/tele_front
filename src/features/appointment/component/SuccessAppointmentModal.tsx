import { ROUTES } from "@/constants/routePath"
import { Button, Icon } from "@/stories/Common"
import Modal from "@/stories/Common/Modal/Modal"
import type React from "react";
import { useNavigate } from "react-router-dom";

export interface SuccessAppointmentModalProps {
    isOpen?: boolean;
    onClose: () => void;
    closeButton: boolean;
}

const SuccessAppointmentModal: React.FC<SuccessAppointmentModalProps> = (
    {
        isOpen = false,
        onClose,
    }
) => {

    const navigate = useNavigate();

    return (
        <Modal
            className={''}
            parentClassName={''}
            size={'xs'}
            isOpen={isOpen}
            onClose={onClose}
            closeButton={false}
            footerClassName="text-center"
            contentClassName="pt-30px"
            footer={
                <Button
                    variant="filled"
                    title="Go to Dashboard"
                    className="rounded-10px px-6 py-2.5 !font-bold"
                    onClick={() => navigate(ROUTES.DASHBOARD.path)}
                />
            }
        >
            <div className="flex flex-col items-center gap-2.5 relative">
                <div
                    onClick={onClose}
                    className="absolute top-0 right-0 cursor-pointer"
                >
                    <Icon name="close" className="text-blackdark icon-wrapper w-30px h-30px" />
                </div>
                <div className="relative mb-7">
                    <Icon name="tickcircle" className="text-Green" />
                </div>
                <h3 className="text-xl leading-7 font-bold text-blackdark mb-18px">Appointment Confirmed!</h3>
                <div className="flex flex-col gap-3 items-center">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-2">
                            <Icon name="calendar" className="text-primary" />
                            <p className="text-base font-medium leading-22px text-blackdark">Apr 30, 2025</p>
                        </div>
                        <div className="bg-primarylight w-1px h-18px"></div>
                        <div className="flex items-center gap-2">
                            <Icon name="todotimer" className="text-primary" />
                            <p className="text-base font-medium leading-22px text-blackdark">2:30 PM</p>
                        </div>
                    </div>
                    <p className="text-base font-semibold leading-22px text-blackdark"><b>Therapist:</b> <span>Dr. Jane Smith</span></p>
                </div>
            </div>
        </Modal>
    )
}

export default SuccessAppointmentModal;