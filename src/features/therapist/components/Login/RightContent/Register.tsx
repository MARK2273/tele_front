import { ROUTES } from '@/constants/routePath';
import type { ErrorResponse, RegistrationFormInterface } from '@/features/login';
import { Button, Icon, InputField } from '@/stories/Common';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { useTherapistRegister } from '@/api/auth';
import { showToast } from '@/helper';
import type { AxiosError } from 'axios';
import PasswordField from '@/stories/Common/PasswordField';
import PasswordChecker from '@/stories/Common/PasswordChecker/PaswordChecker';
import CheckboxField from '@/stories/Common/CheckBox';
import PhoneField from '@/stories/Common/PhoneNumberInput/PhonNumberInput';
import Otp from '@/stories/Common/Otp/Otp';
import { registrationSchema } from '@/features/therapist/validationSchema';


// Added missing interface
interface RegisterCredentials {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  role: string;
}

const tabs = [
  { id: 'General-Info', label: 'General Info' },
  { id: 'Password', label: 'Password' },
  // { id: 'Verification', label: 'Verification' },
];


const totalSteps = tabs.length;

const Register = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('General-Info');
  const params = useParams()

  const { mutateAsync: registerMutation, isPending: isLoading } = useTherapistRegister();
  const {
    register: formRegister,
    watch,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors, isSubmitted },
    control
  } = useForm<RegistrationFormInterface>({
    mode: 'onSubmit',
    resolver: yupResolver(registrationSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: 'therapist11010@yopmail.com',
      phone: '',
      clinicName: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });


  const password = watch('password');

  const registerUser = async (credentials: RegisterCredentials): Promise<void> => {
    try {
      const response = await registerMutation(credentials);
      const { success, data } = response;
      if (success && data) {
        showToast("Email verifyed succesfully.");
        navigate(ROUTES.LOGIN.path );
      }
    } catch (error) {
      showToast(error as AxiosError<ErrorResponse>, 'ERROR');
    }
  };

  const handleFormSubmit: SubmitHandler<RegistrationFormInterface> = async (data) => {
    return  await registerUser({
      // first_name: data.firstName,
      // last_name: data.lastName,
      new_password: data.password,
      // phone: data.phone,
      // clinicName: data.clinicName,
      token:params?.token || 'U2FsdGVkX18RZJw3lchnJoVlIWYUgyWFoSHrsutl8gsDIsNxsvSyr39a9sur0oS941Ta%2BOG%2BE%2FTZR4sM79A52G41YUrdTiSXVDporK%2F8U1gcM8eTltyLlBRHG%2FOnOYrYTNOv0ln7NRcb4CVY0WP9uf5ZaDP0o4yWXgE3HUVmgZjV313Z%2FRPnZDZgbbP4ykDSrbHDYpS52r01pumkP%2BiFUv4uKt%2B6ZPvI9nEkANSskRkEsagcU%2FHTuZR6oIm435ubim%2BMWyMZ%2BS6rZMjaPA3PwIJHl91Dp%2FeVeB8hEXGivEvQOwQ00SKQl3lbPuqRhQdgF8yXgQ4ZoeqPO%2BOinN1Ga%2Fc9j%2Bvhs42kwB1aImcvtdMAlJVXM0%2Bd1o0vudmH%2Bg7c'
    });
  };


  const renderContent = () => {
    switch (activeTab) {
      case 'General-Info':
        return <>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <InputField
                name='firstName'
                register={formRegister}
                type="text"
                label="First Name"
                icon="user"
                iconFirst
                inputClass='!border-primarylight'
                placeholder="First Name"
                parentClassName="w-2/4"
                error={errors.firstName?.message}
              />
              <InputField
                name='lastName'
                register={formRegister}
                type="text"
                label="Last Name"
                icon="user"
                iconFirst
                inputClass='!border-primarylight'
                placeholder="Last Name"
                parentClassName="w-2/4"
                error={errors.lastName?.message}
              />
            </div>
          </div>
          <InputField
            name='email'
            register={formRegister}
            type="email"
             isDisabled={true}
            label="Email"
            placeholder="Email"
            inputClass="w-full !border-primarylight"
            icon="email"
            iconFirst
            error={errors.email?.message}
          />

          <Controller
            name="phone"
            control={control}
            render={({ field }) => {
              return (
                <PhoneField
                  value={field.value}
                  onChange={field.onChange}
                  label={'Contact Number'}
                  country="us"
                  enableSearch={true}
                  error={errors.phone?.message}
                  isReadOnly={false}
                  isModal={false}
                  inputClass="Register_Phone_Field"
                  buttonClass='Register_Btn_Class'
                />
              );
            }}
          />
          <InputField
            name='clinicName'
            register={formRegister}
            type="text"
            label="Clinic Name"
            placeholder="Clinic Name"
            inputClass="w-full !border-primarylight"
            error={errors.clinicName?.message}
          />
        </>
      case 'Password':
        return <>
          <PasswordField
            name="password"
            register={formRegister}
            label="Create Password"
            placeholder="Create Password"
            icon="lock"
            iconFirst
            error={password.length < 1 && isSubmitted  ? 'password is required': ''}
          />
          <PasswordField
            name="confirmPassword"
            register={formRegister}
            label="Confirm Password"
            placeholder="Confirm Password"
            icon="lock"
            iconFirst
            error={errors.confirmPassword?.message}
          />
          <div className="flex items-center justify-between">
            <CheckboxField
              id="acceptTerms"
              name="acceptTerms"
              isDefaultChecked={getValues('acceptTerms')}
              register={formRegister}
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
              onChange={(value)=>setValue('acceptTerms', value)}
              error={errors.acceptTerms?.message}
            />
          </div>
          <div
            className={`${password.length > 0 ? '!h-[130px]' : 'h-[0px]'
              } overflow-hidden transition-all ease-in-out duration-100`}
          >
            <PasswordChecker password={password} />
          </div>
        </>
      case 'Verification':
        return <>
          <div className="flex items-center gap-6">
            <Otp
              length={6}
              isValid={true}
              setValue={() => console.log('working')}
            />
          </div>
        </>
      default:
        return null;
    }
  };

  const currentStep = tabs.findIndex((tab) => tab.id === activeTab) + 1;

  const isFormValid = () => {
    const { firstName, lastName, email,clinicName, phone } = getValues();
    return firstName && lastName && email && phone && clinicName
  };

  const handleNext = () => {
    if (!isFormValid()) return
    if (activeTab === 'General-Info') {
      setActiveTab('Password');
    } else if (activeTab === 'Password') {
      // setActiveTab('Verification');
    }
  };

  return (
    <form id={'from-registration'} onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="flex flex-col gap-30px">
        <Icon name="logo-secondary" />
        {activeTab === 'General-Info' && (
          <div className="flex flex-col gap-2.5">
            <h4 className="text-2xl font-bold text-blackdark">
              Get Started Now
            </h4>
            <p className="text-base font-normal text-primarygray">
              Let's create your account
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
          <div className="grid grid-cols-2 items-center gap-4">
            {tabs.map((tab) => (
              <Button
                variant="none"
                title={tab.label}
                key={tab.id}
                onClick={() => isFormValid() && setActiveTab(tab.id)}
                parentClassName="w-full"
                className={`w-full py-2.5 !text-base rounded-none border-b-4 border-surface ${activeTab === tab.id
                  ? 'text-primary !font-bold !border-primary'
                  : 'text-primarygray'
                  }`}
              />
            ))}
          </div>
        </div>
        <div className="relative flex flex-col gap-4">{renderContent()}</div>
        <div className="relative">
          {activeTab =='Password' ?
          <Button
            variant="filled"
            type={'submit'}
            isDisabled={activeTab !== 'Password'}
          
            title={`${activeTab === 'Verification' ? 'Verify Code' : 'Continue'}`}
            className="w-full rounded-10px !font-bold !leading-5"

          /> :
            <Button
            variant="filled"
            type={'button'}
            isLoading={isLoading}
            title={`${activeTab === 'Verification' ? 'Verify Code' : 'Continue'}`}
             className="w-full rounded-10px !font-bold !leading-5"
             onClick={handleNext}
        />
        }
          {activeTab === 'Verification' && (
            <p className="text-center mt-6 text-blackdark text-sm font-normal">
              Didn't get the code?{' '}
              <span className="font-bold cursor-pointer text-primary">
                Resend Code
              </span>
            </p>
          )}
        </div>
      </div>
    </form>
  );
};

export default Register;