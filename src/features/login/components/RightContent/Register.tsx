import { ROUTES } from '@/constants/routePath';
import { Button, Icon } from '@/stories/Common';
import CheckboxField from '@/stories/Common/CheckBox';
import { InputField } from '@/stories/Common/Input';
import PasswordChecker from '@/stories/Common/PasswordChecker/PaswordChecker';
import PasswordField from '@/stories/Common/PasswordField';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup/src/yup.js';
import type { AxiosError } from 'axios';

import { registrationSchema } from '../../validationSchema';
import type { ErrorResponse, RegistrationFormInterface } from '../../types';
import { UserRole, UserRoleToSlug, type RegisterCredentials } from '@/api/types';
import { useRegister } from '@/api/auth';
import { showToast } from '@/helper';

const Register = () => {
  const navigate = useNavigate();
  const { mutateAsync: registerMutation, isPending: isLoading } = useRegister();

  const {
    register: formRegister,
    watch,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors, isSubmitted }
  } = useForm<RegistrationFormInterface>({
    mode: 'onSubmit',
    resolver: yupResolver(registrationSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      createPassword: '',
      confirmPassword: '',
      remember: false,
    },
  });


  const createPassword = watch('createPassword');
  const remember = getValues('remember');


  const hasPassword = createPassword.length > 0;

  const registerUser = async (credentials: RegisterCredentials): Promise<void> => {
    try {
      const response = await registerMutation(credentials);
      const { success, data } = response;

      if (success && data) {
        showToast("A verification OTP has been sent to your registered email address.");
        navigate(ROUTES.VERIFICATION.path, {
          state: {
            email: credentials.email,
            token: data.token,
            key: 'REGISTER'
          }
        });
      }
    } catch (error) {
      showToast(error as AxiosError<ErrorResponse>, 'ERROR');
    }
  };

  const handleFormSubmit: SubmitHandler<RegistrationFormInterface> = async (data) => {
    await registerUser({
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      password: data.createPassword,
      role: UserRoleToSlug[UserRole.CLIENT],
    });
  };

  const handleGoogleRegister = (): void => {
    console.log('Google register clicked');
  };

  const handleFacebookRegister = (): void => {
    console.log('Facebook register clicked');
  };

  const handleForgotPassword = (): void => {
    navigate(ROUTES.FORGOT.path);
  };

  const handleSignInClick = (): void => {
    navigate(ROUTES.LOGIN.path);
  };

  const handleKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      handleSignInClick();
    }
  };

  const getPasswordError = (): string => {
    if (isSubmitted && createPassword.length < 1) {
      return 'Password is required';
    }
    return '';
  };

  return (
    <>
      <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-30px">
        <Icon name="logo-secondary" />

        <div className="flex flex-col gap-2.5">
          <h4 className="text-2xl font-bold text-blackdark">Get Started Now</h4>
          <p className="text-base font-normal text-primarygray">
            Let's create your account
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-4">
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

          <InputField
            name='email'
            register={formRegister}
            type="email"
            label="Email"
            icon="mail"
            iconFirst
            inputClass='!border-primarylight'
            placeholder="Enter your email"
            error={errors.email?.message}
          />

          <PasswordField
            name='createPassword'
            register={formRegister}
            label="Create Password"
            placeholder="Create Password"
            icon="lock"
            iconFirst
            error={isSubmitted && createPassword.length < 1 ? 'Password is required' : ''}
          />

          <PasswordField
            name='confirmPassword'
            register={formRegister}
            label="Confirm Password"
            placeholder="Confirm Password"
            icon="lock"
            iconFirst
            error={errors.confirmPassword?.message}
          />

          <div className="flex items-center justify-between">
            <CheckboxField
              name='remember'
              onChange={(remember) => setValue('remember', !remember)}
              isDefaultChecked={remember}
              id="remember"
              label="Remember Me"
              labelClass="whitespace-nowrap"
            />
            <Button
              type="button"
              variant="none"
              title="Forgot Password?"
              className="font-bold text-primary !p-0"
              onClick={handleForgotPassword}
            />
          </div>
          <div className={`${createPassword.length > 0 ? '!h-[130px]' : ' '} h-[0px] overflow-hidden transition-all ease-in-out duration-100`}>
            <PasswordChecker password={createPassword} />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Button
            type="submit"
            variant="filled"
            title={isLoading ? 'Signing Up...' : 'Sign Up'}
            isLoading={isLoading}
            isDisabled={isLoading}
            className="w-full rounded-10px !font-bold !leading-5"
          />

          <div className="relative">
            <div className="h-1px bg-primarylight w-full my-2.5" />
            <div className="absolute left-2/4 -translate-x-2/4 bg-white rounded-full px-3.5 -top-0.5">
              <span className="text-xl leading-4">or</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <Button
              type="button"
              variant="none"
              title="Google"
              icon={<Icon name="google" />}
              isIconFirst
              onClick={handleGoogleRegister}
              parentClassName="w-2/4"
              className="w-full border border-solid border-primarylight rounded-10px !leading-5"
              isDisabled={isLoading}
            />
            <Button
              type="button"
              variant="none"
              title="Facebook"
              icon={<Icon name="facebooklogo" />}
              isIconFirst
              onClick={handleFacebookRegister}
              parentClassName="w-2/4"
              className="w-full border border-solid border-primarylight rounded-10px !leading-5"
              isDisabled={isLoading}
            />
          </div>
        </div>
      </form>


      <p className="text-center mt-6 text-blackdark text-sm font-normal">
        Already have an Account?{' '}
        <span
          className="font-bold cursor-pointer hover:underline"
          onClick={handleSignInClick}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
        >
          Sign In
        </span>
      </p>
    </>
  );
};

export default Register;



