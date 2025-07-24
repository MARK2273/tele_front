import { ROUTES } from '@/constants/routePath';
import { Button, Icon } from '@/stories/Common';
import CheckboxField from '@/stories/Common/CheckBox';
import { InputField } from '@/stories/Common/Input';
import PasswordField from '@/stories/Common/PasswordField';
import PhoneField from '@/stories/Common/PhoneNumberInput/PhonNumberInput';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('General-Info');

  const tabs = [
    { id: 'General-Info', label: 'General Info' },
    { id: 'Password', label: 'Password' },
    { id: 'Verification', label: 'Verification' },
  ];
  const currentStep = tabs.findIndex((tab) => tab.id === activeTab) + 1;
  const totalSteps = tabs.length;

  const renderContent = () => {
    switch (activeTab) {
      case 'General-Info':
        return (
          <>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <InputField
                  type="text"
                  label="First Name"
                  icon="user"
                  iconFirst
                  inputClass='!border-primarylight'
                  placeholder="First Name"
                  parentClassName="w-2/4"
                />
                <InputField
                  type="text"
                  label="Last Name"
                  icon="user"
                  iconFirst
                  inputClass='!border-primarylight'
                  placeholder="Last Name"
                  parentClassName="w-2/4"
                />
              </div>
            </div>
            <InputField
              type="email"
              label="Email"
              placeholder="Email"
              inputClass="w-full !border-primarylight"
              icon="email"
              iconFirst
            />
            <PhoneField label="Contact Number" placeholder="Phone Number" inputClass="Register_Phone_Field" buttonClass='Register_Btn_Class' />
            <InputField
              type="email"
              label="Clinic Name"
              placeholder="Clinic Name"
              inputClass="w-full !border-primarylight"
            />
          </>
        );
      case 'Password':
        return (
          <>
            <PasswordField
              label="Create Password"
              placeholder="Create Password"
              icon="lock"
              iconFirst
            />
            <PasswordField
              label="Confirm Password"
              placeholder="Confirm Password"
              icon="lock"
              iconFirst
            />
            <div className="flex items-center justify-between">
              <CheckboxField
                id="remember"
                label={
                  <p>
                    Accept our{' '}
                    <span className="font-bold text-primary underline">
                      Privacy Policy
                    </span>{' '}
                    and{' '}
                    <span className="font-bold text-primary underline">
                      Terms & Conditions
                    </span>
                  </p>
                }
                labelClass="whitespace-nowrap text-black"
              />
            </div>
            <ul className="flex flex-col gap-2.5">
              <li className="flex items-center gap-2 text-Red text-sm font-normal leading-3.5">
                <Icon
                  name="invalidcross"
                  className="icon-wrapper w-18px h-18px"
                />
                <span>At least 8 characters</span>
              </li>
              <li className="flex items-center gap-2 text-Red text-sm font-normal leading-3.5">
                <Icon
                  name="invalidcross"
                  className="icon-wrapper w-18px h-18px"
                />
                <span>Contains one lowercase letter</span>
              </li>
              <li className="flex items-center gap-2 text-Green text-sm font-normal leading-3.5">
                <Icon
                  name="validcheck"
                  className="icon-wrapper w-18px h-18px"
                />
                <span>Contains one uppercase letter</span>
              </li>
              <li className="flex items-center gap-2 text-Green text-sm font-normal leading-3.5">
                <Icon
                  name="validcheck"
                  className="icon-wrapper w-18px h-18px"
                />
                <span>Contain one number</span>
              </li>
              <li className="flex items-center gap-2 text-Green text-sm font-normal leading-3.5">
                <Icon
                  name="validcheck"
                  className="icon-wrapper w-18px h-18px"
                />
                <span>Contain one special character (@,#,$,%, etc.)</span>
              </li>
            </ul>
          </>
        );
      case 'Verification':
        return (
          <div className="flex items-center gap-6">
            <InputField
              type="text"
              inputClass="text-center text-xl"
            />
            <InputField
              type="text"
              inputClass="text-center text-xl"
            />
            <InputField
              type="text"
              inputClass="text-center text-xl"
            />
            <InputField
              type="text"
              inputClass="text-center text-xl"
            />
            <InputField
              type="text"
              inputClass="text-center text-xl"
            />
            <InputField
              type="text"
              inputClass="text-center text-xl"
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div className="flex flex-col gap-30px">
        <Icon name="logo-secondary" />
        {activeTab === 'General-Info' && (
          <div className="flex flex-col gap-2.5">
            <h4 className="text-2xl font-bold text-blackdark">
              Get Started Now
            </h4>
            <p className="text-base font-normal text-primarygray">
              Let’s create your account
            </p>
          </div>
        )}
        {activeTab === 'Password' && (
          <div className="flex flex-col gap-2.5">
            <h4 className="text-2xl font-bold text-blackdark">
              Create Password
            </h4>
            <p className="text-base font-normal text-primarygray">
              Create password for your new account.
            </p>
          </div>
        )}
        {activeTab === 'Verification' && (
          <div className="flex flex-col gap-2.5">
            <h4 className="text-2xl font-bold text-blackdark">
              Two-step Authentication
            </h4>
            <p className="text-base font-normal text-primarygray">
              Please enter the OTP to verify your account. A Code has been sent
              to r*****************8@gmail.com
            </p>
          </div>
        )}
        <div className="flex flex-col gap-3.5">
          <h5 className="text-xl font-normal text-blackdark">
            Step {currentStep} of {totalSteps}
          </h5>
          <div className="grid grid-cols-3 items-center gap-4">
            {tabs.map((tab) => (
              <Button
                variant="none"
                title={tab.label}
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                parentClassName="w-full"
                className={`w-full py-2.5 !text-base rounded-none border-b-4 border-surface ${activeTab === tab.id
                  ? 'text-primary !font-bold !border-primary'
                  : 'text-primarygray'
                  }`}

              ></Button>
            ))}
          </div>
        </div>
        <div className="relative flex flex-col gap-4">{renderContent()}</div>
        <div className="relative">
          <Button
            variant="filled"
            title={`${activeTab === 'Verification' ? 'Verify Code' : 'Continue'}`}
            className="w-full rounded-10px !font-bold !leading-5"
          />
          {activeTab === 'Verification' && (
            <p className="text-center mt-6 text-blackdark text-sm font-normal">
              Didn’t get the code?{' '}
              <span className="font-bold cursor-pointer text-primary">
                Resend Code
              </span>
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default Register;
