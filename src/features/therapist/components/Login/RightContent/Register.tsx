import { ROUTES } from '@/constants/routePath';
import type {
  ErrorResponse,
  RegistrationFormInterface,
} from '@/features/login';
import { Button, Icon, InputField } from '@/stories/Common';
import { yupResolver } from '@hookform/resolvers/yup';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTherapistRegister } from  '@/api/auth';
import {useGetTherapistByToken} from '@/api/therapist';
import { showToast } from '@/helper';
import type { AxiosError } from 'axios';
import PasswordField from '@/stories/Common/PasswordField';
import PasswordChecker from '@/stories/Common/PasswordChecker/PaswordChecker';
import CheckboxField from '@/stories/Common/CheckBox';
import PhoneField from '@/stories/Common/PhoneNumberInput/PhonNumberInput';
import Otp from '@/stories/Common/Otp/Otp';
import { registrationSchema } from '@/features/therapist/validationSchema';
import Spinner from '@/stories/Common/Loader/Spinner.tsx';
import type { RegisterCredentials, VerifyOtpCredentials } from '@/features/therapist/types';

type TabId = 'General-Info' | 'Password' | 'Verification';

const TABS = [
  { id: 'General-Info' as TabId, label: 'General Info' },
  { id: 'Password' as TabId, label: 'Password' },
  //enable it for user registeration
  // { id: 'Verification' as TabId, label: 'Verification' },
] as const;

const TOTAL_STEPS = TABS.length;
const OTP_LENGTH = 6;
const RESEND_COOLDOWN = 60; // seconds

const Register = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabId>('General-Info');
  const [searchParams] = useSearchParams();

  // OTP related state
  const [otpValue, setOtpValue] = useState<string>('');
  const [otpError, setOtpError] = useState<string>('');
  const [isOtpValid, setIsOtpValid] = useState<boolean>(true);
  const [resendTimer, setResendTimer] = useState<number>(0);
  const [canResend, setCanResend] = useState<boolean>(true);


  const tokenFromUrl = searchParams.get("token")

  const { mutateAsync: registerMutation, isPending: isRegisterLoading } = useTherapistRegister();
  const { mutateAsync: getUserDetail, isPending: isGettingUser } = useGetTherapistByToken();
//enbale this and create verfiy otp for registration
  // const { mutateAsync: verifyOtpMutation, isPending: isVerifyingOtp } = useVerifyOtp();

  const {
    register: formRegister,
    watch,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors, isSubmitted },
    control,
    reset
  } = useForm<RegistrationFormInterface>({
    mode: 'onSubmit',
    resolver: yupResolver(registrationSchema),
    defaultValues: {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  clinicName: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false,
},
  });

  const password = watch('password') || '';
  const maskedEmail = getValues('email') || ''


  const registerUser = async (credentials: RegisterCredentials): Promise<void> => {
    try {
      const response = await registerMutation(credentials);
      const { success, data } = response;

      if (success && data) {
        showToast('Registration successful!');
        // setActiveTab('Verification');
        // startResendTimer();
        navigate(ROUTES.LOGIN.path)
      }
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      showToast(axiosError, 'ERROR');
    }
  }

  // Timer effect for resend cooldown
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [resendTimer]);

  const verifyOtp = useCallback(async (credentials: VerifyOtpCredentials): Promise<void> => {
    try {
      // Replace with your actual OTP verification API call
      // const response = await verifyOtpMutation(credentials);

      // Mock response for now - replace with actual API call
      const response = { success: true, data: {} };

      if (response.success) {
        showToast('Email verified successfully! Registration completed.');
        navigate(ROUTES.LOGIN.path);
      }
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      setOtpError('Invalid OTP code. Please try again.');
      setIsOtpValid(false);
      setOtpValue('');
      showToast(axiosError, 'ERROR');
    }
  }, [navigate]);

  const startResendTimer = useCallback(() => {
    setCanResend(false);
    setResendTimer(RESEND_COOLDOWN);
  }, []);

  const handleResendOtp = useCallback(async () => {
    if (!canResend || !tokenFromUrl) return;

    try {
      // Call resend OTP API here
      // const response = await resendOtpMutation({ token: tokenFromUrl });
      showToast('OTP has been resent to your email.');
      startResendTimer();
      setOtpValue('');
      setOtpError('');
      setIsOtpValid(true);
    } catch (error) {
      showToast('Failed to resend OTP. Please try again.', 'ERROR');
    }
  }, [canResend, tokenFromUrl, startResendTimer]);

  const handleFormSubmit: SubmitHandler<RegistrationFormInterface> = useCallback(async (data) => {
    // This handles the registration (General Info + Password completion)
    const credentials: RegisterCredentials = {
      first_name: data.firstName,
      last_name: data.lastName,
      phone: data.phone,
      clinic_name: data.clinicName,
      token: tokenFromUrl,
      new_password: data.password,
    };

    return await registerUser(credentials);
  }, [registerUser, tokenFromUrl]);

  const handleOtpSubmit = useCallback(async () => {
    if (otpValue.length !== OTP_LENGTH) {
      setOtpError('Please enter a valid 6-digit OTP code.');
      setIsOtpValid(false);
      return;
    }

    const credentials: VerifyOtpCredentials = {
      otp_code: otpValue,
      token: tokenFromUrl,
    };

    return await verifyOtp(credentials);
  }, [otpValue, tokenFromUrl, verifyOtp]);

  const handleOtpChange = useCallback((value: string) => {
    setOtpValue(value);
    setOtpError('');
    setIsOtpValid(true);
  }, []);

  const isFormValid =useCallback(() => {
    const { firstName, lastName, email, clinicName, phone, password, confirmPassword, acceptTerms } = watch();
    switch (activeTab) {
      case 'General-Info':
        return firstName && lastName && email && phone && clinicName;
      case 'Password':
        return password && confirmPassword && acceptTerms;
      case 'Verification':
        return otpValue.length === OTP_LENGTH;
      default:
        return false;
    }
  },[watch ,activeTab ,otpValue])

  const handleNext =(e?: React.MouseEvent) => {
    e?.preventDefault();

    if (!isFormValid()) return;
    if (activeTab === 'General-Info') {
      setActiveTab('Password');
    }
    // Password tab submission is handled by form submit
  }

  const handleGetUser = async (token: string | null) => {
    if (!token) return;

    try {
      const response = await getUserDetail(token );

      if (response.error) return;
       const userData = response?.data

      reset({
        email: userData.email ,
        firstName: userData.first_name,
        lastName: userData.last_name,
        phone: userData.phone,
        clinicName: userData.clinicName,
      });
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  }

  const maskEmail = useCallback((email: string) => {
    if (!email) return '';
    const [localPart, domain] = email.split('@');
    if (!localPart || !domain) return email;

    const maskedLocal = localPart.charAt(0) + '*'.repeat(Math.max(localPart.length - 2, 1)) + localPart.slice(-1);
    return `${maskedLocal}@${domain}`;
  }, []);

  const renderGeneralInfo = useMemo(() => (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <InputField
            name="firstName"
            register={formRegister}
            type="text"
            label="First Name"
            icon="user"
            iconFirst
            inputClass="!border-primarylight"
            placeholder="First Name"
            parentClassName="w-2/4"
            error={errors.firstName?.message}
          />
          <InputField
            name="lastName"
            register={formRegister}
            type="text"
            label="Last Name"
            icon="user"
            iconFirst
            inputClass="!border-primarylight"
            placeholder="Last Name"
            parentClassName="w-2/4"
            error={errors.lastName?.message}
          />
        </div>
      </div>
      <InputField
        name="email"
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
        render={({ field }) => (
          <PhoneField
            value={field.value}
            onChange={field.onChange}
            label="Contact Number"
            country="us"
            enableSearch={true}
            error={errors.phone?.message}
            isReadOnly={false}
            isModal={false}
            inputClass="Register_Phone_Field"
            buttonClass="Register_Btn_Class"
          />
        )}
      />
      <InputField
        name="clinicName"
        register={formRegister}
        type="text"
        label="Clinic Name"
        placeholder="Clinic Name"
        inputClass="w-full !border-primarylight"
        error={errors.clinicName?.message}
      />
    </>
  ), [formRegister, control, errors]);

  const renderPassword = useMemo(() => (
    <>
      <PasswordField
        name="password"
        register={formRegister}
        label="Create Password"
        placeholder="Create Password"
        icon="lock"
        iconFirst
        error={password?.length < 1 && isSubmitted ? 'password is required' : ''}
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
          onChange={(value) => setValue('acceptTerms', value)}
          error={errors.acceptTerms?.message}
        />
      </div>
      <div
        className={`${
          password.length > 0 ? '!h-[130px]' : 'h-[0px]'
        } overflow-hidden transition-all ease-in-out duration-100`}
      >
        <PasswordChecker password={password} />
      </div>
    </>
  ), [formRegister, password, isSubmitted, errors, getValues, setValue]);

  const renderVerification = useMemo(() => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-center">
        <Otp
          length={OTP_LENGTH}
          isValid={isOtpValid}
          setValue={handleOtpChange}
          value={otpValue}
        />
      </div>
      {otpError && (
        <p className="text-red-500 text-sm text-center">{otpError}</p>
      )}
      <div className="text-center text-sm text-primarygray">
        <p>Enter the {OTP_LENGTH}-digit code sent to your email</p>
        <p className="font-medium">{maskEmail(maskedEmail)}</p>
      </div>
    </div>
  ), [isOtpValid, handleOtpChange, otpValue, otpError, maskEmail]);

  const renderContent = useCallback(() => {
    switch (activeTab) {
      case 'General-Info':
        return renderGeneralInfo;
      case 'Password':
        return renderPassword;
      case 'Verification':
        return renderVerification;
      default:
        return null;
    }
  }, [activeTab, renderGeneralInfo, renderPassword, renderVerification]);

  const currentStep = useMemo(() =>
      TABS.findIndex((tab) => tab.id === activeTab) + 1,
    [activeTab]
  );

  const headerContent = useMemo(() => {
    const headers = {
      'General-Info': {
        title: 'Get Started Now',
        subtitle: "Let's create your account"
      },
      'Password': {
        title: 'Create Password',
        subtitle: 'Create password for your new account.'
      },
      'Verification': {
        title: 'Two-step Authentication',
        subtitle: `Please enter the OTP to verify your account. A Code has been sent to ${maskEmail(maskedEmail)}`
      }
    };

    return headers[activeTab];
  }, [activeTab, maskEmail]);

  const handleTabClick = (tabId: TabId) => {
      if (isFormValid()) {
        setActiveTab(tabId);
      }
  }

  const getButtonTitle = useMemo(() => {
    switch (activeTab) {
      case 'General-Info':
        return 'Continue';
      case 'Password':
        return 'Register';
      case 'Verification':
        return 'Verify Code';
      default:
        return 'Continue';
    }
  }, [activeTab]);

  const shouldShowForm = useMemo(() => {
    return activeTab === 'General-Info' || activeTab === 'Password';
  }, [activeTab]);

  useEffect(() => {
    if (tokenFromUrl) {
      handleGetUser(tokenFromUrl);
    }
  }, [tokenFromUrl]);

  if (isGettingUser && tokenFromUrl) {
    return <Spinner />;
  }

  return (
    <div className="flex flex-col gap-30px">
      <Icon name="logo-secondary" />

      <div className="flex flex-col gap-2.5">
        <h4 className="text-2xl font-bold text-blackdark">
          {headerContent.title}
        </h4>
        <p className="text-base font-normal text-primarygray">
          {headerContent.subtitle}
        </p>
      </div>

      <div className="flex flex-col gap-3.5">
        <h5 className="text-xl font-normal text-blackdark">
          Step {currentStep} of {TOTAL_STEPS}
        </h5>
        {/* set col to 3 for enabling  otp view */}
        <div className="grid grid-cols-2 items-center gap-4">
          {TABS.map((tab,) => {

            return (
              <Button
                variant="none"
                title={tab.label}
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                parentClassName="w-full"
                className={`w-full py-2.5 !text-base rounded-none border-b-4 border-surface ${
                  activeTab === tab.id
                    ? 'text-primary !font-bold !border-primary'
                    :'text-primarygray hover:text-primary cursor-pointer'
                    
                }`}
              />
            );
          })}
        </div>
      </div>

      <div className="relative flex flex-col gap-4">
        {renderContent()}
      </div>

      <div className="relative">
        {shouldShowForm ? (
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            {activeTab === 'Password' ? (
              <Button
                variant="filled"
                type="submit"
                isLoading={isRegisterLoading}
                isDisabled={!isFormValid()}
                title={getButtonTitle}
                
                className="w-full rounded-10px !font-bold !leading-5"
              />
            ) : (
              <Button
                variant="filled"
                type="button"
                isDisabled={!isFormValid()}
                title={getButtonTitle}
                className="w-full rounded-10px !font-bold !leading-5"
                onClick={handleNext}
              />
            )}
          </form>
        ) : (
          // Verification tab - separate from form
          <Button
            variant="filled"
            type="button"
            // isLoading={isVerifyingOtp} 
            isDisabled={!isFormValid()}
            title={getButtonTitle}
            className="w-full rounded-10px !font-bold !leading-5"
            onClick={handleOtpSubmit}
          />
        )}

        {activeTab === 'Verification' && (
          <div className="text-center mt-6">
            <p className="text-blackdark text-sm font-normal">
              Didn't get the code?{' '}
              {canResend ? (
                <span
                  className="font-bold cursor-pointer text-primary hover:underline"
                  onClick={handleResendOtp}
                >
                  Resend Code
                </span>
              ) : (
                <span className="font-bold text-gray-400">
                  Resend Code ({resendTimer}s)
                </span>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Register;