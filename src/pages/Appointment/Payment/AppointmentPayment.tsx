import { Button, Image } from "@/stories/Common";
import Insurance from "@/assets/images/insurance.png";
import Visa from "@/assets/images/visa.png";
import MasterCard from "@/assets/images/mastercard.png";
import Stripe from "@/assets/images/stripe.png";
import CheckboxField from "@/stories/Common/CheckBox";
import RadioField from "@/stories/Common/RadioBox";
import { useState } from "react";
import ConfirmAppointmentModal from "@/features/appointment/component/ConfirmAppointmentModal";

const AppointmentPayment = () => {

    const [selectedOption, setSelectedOption] = useState<string>("insurance");
    const [selectedCard, setSelectedCard] = useState<string>("visa");

    const handleRadioChange = (value: string) => {
        setSelectedOption(value);
    };

    const handleCardSelect = (card: string) => {
        setSelectedCard(card);
    };

    const [openConfirmAppointmentModal, setopenConfirmAppointmentModal] = useState(false);

    const toggleConfirmAppointmentModal = () => {
        setopenConfirmAppointmentModal(!openConfirmAppointmentModal);
    };

    return (
        <>
            <div className="bg-white rounded-20px border border-solid border-surface p-5">
                <div className="flex flex-col gap-5">
                    <h4 className="text-lg leading-6 font-bold text-blackdark">Payment Gateway</h4>
                    <h6 className="text-base font-semibold leading-22px text-blackdark">Payment Options</h6>
                    <div className="flex flex-col gap-5 max-w-640px">

                        {/* Insurance Option */}
                        <div className="flex flex-col gap-3.5">
                            <RadioField
                                id="insurance"
                                label="Apply Insurance"
                                isChecked={selectedOption === "insurance"}
                                onChange={() => handleRadioChange("insurance")}
                            />
                            {selectedOption === "insurance" && (
                                <Image imgPath={Insurance} className="h-28 w-44" />
                            )}
                        </div>

                        {/* Credit/Debit Card Option */}
                        <div className="flex flex-col gap-3.5">
                            <RadioField
                                id="credit"
                                label="Pay with Credit/Debit Card"
                                isChecked={selectedOption === "credit"}
                                onChange={() => handleRadioChange("credit")}
                            />
                            {selectedOption === "credit" && (
                                <div className="flex flex-col gap-3">
                                    {/* Visa */}
                                    <div
                                        onClick={() => handleCardSelect("visa")}
                                        className={`border rounded-10px p-4 flex items-center justify-between cursor-pointer
                                        ${selectedCard === "visa" ? "border-primary" : "border-surface"}
                                    `}
                                    >
                                        <div className="flex items-start gap-3">
                                            <Image imgPath={Visa} />
                                            <div className="flex flex-col gap-1">
                                                <h6 className="text-sm font-bold leading-18px text-blackdark">Visa ending in 4242</h6>
                                                <p className="text-sm font-semibold leading-18px text-primarygray">Expiry 08/29</p>
                                            </div>
                                        </div>
                                        <CheckboxField id="visa" label="" isChecked={selectedCard === "visa"} />
                                    </div>

                                    {/* Mastercard */}
                                    <div
                                        onClick={() => handleCardSelect("master")}
                                        className={`border rounded-10px p-4 flex items-center justify-between cursor-pointer
                                        ${selectedCard === "master" ? "border-primary" : "border-surface"}
                                    `}
                                    >
                                        <div className="flex items-start gap-3">
                                            <Image imgPath={MasterCard} />
                                            <div className="flex flex-col gap-1">
                                                <h6 className="text-sm font-bold leading-18px text-blackdark">Mastercard ending in 1234</h6>
                                                <p className="text-sm font-semibold leading-18px text-primarygray">Expiry 11/25</p>
                                            </div>
                                        </div>
                                        <CheckboxField id="master" label="" isChecked={selectedCard === "master"} />
                                    </div>

                                    {/* Stripe */}
                                    <div
                                        onClick={() => handleCardSelect("stripe")}
                                        className={`border rounded-10px p-4 flex items-center justify-between cursor-pointer
                                        ${selectedCard === "stripe" ? "border-primary" : "border-surface"}
                                    `}
                                    >
                                        <div className="flex items-start gap-3">
                                            <Image imgPath={Stripe} />
                                            <div className="flex flex-col gap-1">
                                                <h6 className="text-sm font-bold leading-18px text-blackdark">Stripe ending in 4568</h6>
                                                <p className="text-sm font-semibold leading-18px text-primarygray">Expiry 11/36</p>
                                            </div>
                                        </div>
                                        <CheckboxField id="stripe" label="" isChecked={selectedCard === "stripe"} />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Footer Buttons */}
                    <div className="flex items-center justify-end gap-5 pt-30px border-t border-solid border-surface">
                        <Button
                            variant="outline"
                            title="Cancel"
                            className="rounded-10px px-6 !font-bold"
                        />
                        <Button
                            variant="filled"
                            title={selectedOption === "insurance" ? "Apply Insurance" : "Confirm & Pay"}
                            className="rounded-10px px-6 !font-bold"
                            onClick={selectedOption === "insurance" ? undefined : toggleConfirmAppointmentModal}
                        />
                    </div>
                </div>
            </div>

            {
                openConfirmAppointmentModal && (
                    <ConfirmAppointmentModal
                        isOpen={openConfirmAppointmentModal}
                        onClose={() => setopenConfirmAppointmentModal(false)}
                        closeButton={true}
                    />
                )
            }
        </>
    );
};

export default AppointmentPayment;
