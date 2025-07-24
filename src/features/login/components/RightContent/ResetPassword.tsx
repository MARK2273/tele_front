import { Button, Icon } from '@/stories/Common';
import PasswordChecker from '@/stories/Common/PasswordChecker/PaswordChecker';
import PasswordField from '@/stories/Common/PasswordField';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import type { AxiosError } from 'axios';

import { validationSchema } from '../../validationSchema';
import type { ErrorResponse, ResetPasswordCredentials, ResetPasswordFormInterface } from '../../types';
import { useResetPassword } from '@/api/auth';
import { showToast } from '@/helper';
import { ROUTES } from '@/constants/routePath';

const ResetPassword = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { mutateAsync: resetPasswordMutation, isPending: isLoading } = useResetPassword();

  const {
    register,
    formState: { errors, isSubmitted },
    watch,
    handleSubmit
  } = useForm<ResetPasswordFormInterface>({
    mode: 'onSubmit',
    resolver: yupResolver(validationSchema),
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
  });

  const newPassword = watch('newPassword');
  const hasPassword = newPassword.length > 0;

  const resetPassword = async (credentials: ResetPasswordCredentials): Promise<void> => {
    try {
      const response = await resetPasswordMutation(credentials);
      const { success, data } = response;

      if (success && data) {
        showToast('Password reset successfully');
        navigate(ROUTES.PASSWORD_CHANGED.path);
      }
    } catch (error) {
      showToast(error as AxiosError<ErrorResponse>, 'ERROR');
      throw error;
    }
  };

  const onSubmit: SubmitHandler<ResetPasswordFormInterface> = async (data) => {
    await resetPassword({
      newPassword: data.newPassword,
      token: state.token
    });
  };

  const getNewPasswordError = (): string => {
    if (newPassword.length < 1 && isSubmitted) {
      return 'New password is required';
    }
    return '';
  };

  return (
    <div className="flex flex-col gap-30px">
      <Icon name="logo-secondary" />

      <div className="flex flex-col gap-2.5">
        <h4 className="text-2xl font-bold text-blackdark">
          Set New Password
        </h4>
        <p className="text-base font-normal text-primarygray">
          Enter and confirm your new password below.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <PasswordField
          name="newPassword"
          register={register}
          label="New Password"
          placeholder="New Password"
          icon="lock"
          iconFirst
          error={getNewPasswordError()}
        />

        <PasswordField
          name="confirmPassword"
          register={register}
          label="Confirm Password"
          placeholder="Confirm Password"
          icon="lock"
          iconFirst
          error={errors.confirmPassword?.message}
        />

        <div
          className={`${hasPassword ? '!h-[130px]' : 'h-[0px]'
            } overflow-hidden transition-all ease-in-out duration-100`}
        >
          <PasswordChecker password={newPassword} />
        </div>

        <Button
          type="submit"
          variant="filled"
          title="Reset Password"
          className="w-full rounded-10px !font-bold !leading-5"
          isDisabled={isLoading}
          isLoading={isLoading}
        />
      </form>
    </div>
  );
};

export default ResetPassword;