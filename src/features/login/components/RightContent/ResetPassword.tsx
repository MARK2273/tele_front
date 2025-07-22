import { Button, Icon } from '@/stories/Common';
import PasswordChecker from '@/stories/Common/PasswordChecker/PaswordChecker';
import PasswordField from '@/stories/Common/PasswordField';

import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForgotPasswordFlow } from '../../hooks/useForgotPassword';
import { toast } from 'react-toastify';
import { validationSchema } from '../../validationSchema';
import type { ResetPasswordFormInterface } from '../../types';



const ResetPassword = () => {
  const { resetPassword, isResetPasswordLoading } = useForgotPasswordFlow();
  const { state } = useLocation();

  const {
    register,
    formState: { errors },
    getValues,
    watch,
    handleSubmit
  } = useForm<ResetPasswordFormInterface>({
    mode: 'onChange',
    resolver: yupResolver(validationSchema),
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
      oldPassword: ''
    },
  });

  const newPassword = watch('newPassword');

  const onSubmit = () => {
    resetPassword({ newPassword, token: state.token }).then(() => {
      toast.success('Password reset successfully');
    }).catch((error) => {
      toast.error(error.response?.data?.message);
    })
  };

  return (
    <>
      <div className="flex flex-col gap-30px">
        <Icon name="logosecondary" />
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
            {...register('newPassword')}
            label="New Password"
            placeholder="New Password"
            icon="lock"
            iconFirst
            error={errors.newPassword?.message}
          />
          <PasswordField
            {...register('confirmPassword')}
            label="Confirm Password"
            placeholder="Confirm Password"
            icon="lock"
            iconFirst
            error={errors.confirmPassword?.message}
          />
          <PasswordChecker password={newPassword} />
        </form>
        <div className="flex flex-col gap-4">
          <Button
            variant="filled"
            title="Reset Password"
            className="w-full rounded-10px !font-bold !leading-5"
            isDisabled={isResetPasswordLoading}
            isLoading={isResetPasswordLoading}
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </div>
    </>
  );
};

export default ResetPassword;