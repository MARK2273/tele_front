import { use, useState } from 'react';
import { Button, Icon } from '@/stories/Common';
import { InputField } from '@/stories/Common/Input';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useForgotPasswordFlow } from '../../hooks/useForgotPassword';
import { ROUTES } from '@/constants/routePath';
import { toast } from 'react-toastify';

interface ForgotPasswordFormData {
  email: string;
}

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { forgotPasswordApi } = useForgotPasswordFlow();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    mode: 'onChange',
    defaultValues: {
      email: '',
    },
  });

  const handleFormSubmit: SubmitHandler<ForgotPasswordFormData> = async (data) => {
    setIsLoading(true);
    try {
      forgotPasswordApi({ email: data.email }).then(() => toast.success('Reset OTP sent to your email.'))
    } catch (error) {
      console.error('Error sending reset link:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = (): void => {
    navigate(ROUTES.LOGIN.path);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="flex flex-col gap-30px"
      >
        <Icon name="logosecondary" />
        <div className="flex flex-col gap-2.5">
          <h4 className="text-2xl font-bold text-blackdark">Forgot Password</h4>
          <p className="text-base font-normal text-primarygray">
            Enter your registered email or phone number. We'll send a One-Time
            Passcode (OTP) to verify.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <InputField
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            })}
            type="email"
            label="Email"
            icon="email"
            iconFirst
            placeholder="Email"
            error={errors.email?.message}
            autoComplete="email"
          />
        </div>
        <div className="flex flex-col gap-4">
          <Button
            type="submit"
            variant="filled"
            title={isLoading || isSubmitting ? 'Sending...' : 'Send Reset Link'}
            className="w-full rounded-10px !font-bold !leading-5"
            isDisabled={isLoading || isSubmitting}
          />
        </div>
      </form>
      <p className="text-center mt-6 text-blackdark text-sm font-normal">
        Back to{' '}
        <span
          className="font-bold cursor-pointer hover:underline"
          onClick={handleBackToLogin}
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