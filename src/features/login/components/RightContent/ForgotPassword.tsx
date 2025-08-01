import { Button, Icon } from '@/stories/Common';
import { InputField } from '@/stories/Common/Input';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import type { AxiosError } from 'axios';

import { ROUTES } from '@/constants/routePath';
import { showToast } from '@/helper';
import { useForgotPassword } from '@/api/auth';
import type {
  ErrorResponse,
  ForgotPasswordCredentials,
  ForgotPasswordResponse,
} from '../../types';
import { yupResolver } from '@hookform/resolvers/yup';
import { emailValidationSchema } from '../../validationSchema';
import { useRoleFromUrl } from '@/hooks/useRoleFromUrl';
import type { UserRoleSlugs ,UserRole} from '@/api/types';

interface ForgotPasswordFormData {
  email: string;
  role? :UserRoleSlugs[UserRole]
}

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { mutateAsync: forgotPasswordMutation, isPending: isLoading } =
    useForgotPassword();
  const role = useRoleFromUrl();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: yupResolver(emailValidationSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
    },
  });

  const isProcessing = isLoading || isSubmitting;

  const sendForgotPasswordOtp = async (
    credentials: ForgotPasswordCredentials
  ): Promise<void> => {
    try {
      const response = await forgotPasswordMutation(credentials);
      const { success, data } = response as ForgotPasswordResponse;

      if (success && data) {
        showToast('Reset OTP sent to your email.');
        navigate(ROUTES.VERIFICATION.path, {
          state: {
            email: credentials.email,
            token: data.token,
            key: 'FORGOT_PASSWORD',
          },
        });
      }
    } catch (error) {
      showToast(error as AxiosError<ErrorResponse>, 'ERROR');
    }
  };

  const handleFormSubmit: SubmitHandler<ForgotPasswordFormData> = async (
    data
  ) => {
    await sendForgotPasswordOtp({ email: data.email, role });
  };

  const handleBackToLogin = (): void => {
    navigate(ROUTES.LOGIN.path);
  };

  const handleKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      handleBackToLogin();
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="flex flex-col gap-30px"
      >
        <Icon name="logo-secondary" />

        <div className="flex flex-col gap-2.5">
          <h4 className="text-2xl font-bold text-blackdark">Forgot Password</h4>
          <p className="text-base font-normal text-primarygray">
            Enter your registered email or phone number. We'll send a One-Time
            Passcode (OTP) to verify.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <InputField
            name="email"
            register={register}
            type="email"
            label="Email"
            icon="email"
            iconFirst
            placeholder="Email"
            error={errors.email?.message}
            autoComplete="email"
            inputClass="!border-primarylight"
          />

          <Button
            type="submit"
            variant="filled"
            title={isProcessing ? 'Sending...' : 'Send Reset Link'}
            className="w-full rounded-10px !font-bold !leading-5"
            isDisabled={isProcessing}
            isLoading={isProcessing}
          />
        </div>
      </form>

      <p className="text-center mt-6 text-blackdark text-sm font-normal">
        Back to{' '}
        <span
          className="font-bold cursor-pointer hover:underline"
          onClick={handleBackToLogin}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
        >
          Log In
        </span>
      </p>
    </>
  );
};

export default ForgotPassword;
