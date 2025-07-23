import { Button, Icon } from '@/stories/Common';
import PasswordChecker from '@/stories/Common/PasswordChecker/PaswordChecker';
import PasswordField from '@/stories/Common/PasswordField';

import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForgotPasswordFlow } from '../../hooks/useForgotPassword';
import { validationSchema } from '../../validationSchema';
import type { ResetPasswordFormInterface } from '../../types';



const ResetPassword = () => {
  const { resetPassword, isResetPasswordLoading } = useForgotPasswordFlow();
  const { state } = useLocation();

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

  const onSubmit = () => {
    resetPassword({ newPassword, token: state.token })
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
            error={newPassword.length < 1 && isSubmitted ? 'New password is required' : ''}
          />
          <PasswordField
            {...register('confirmPassword')}
            label="Confirm Password"
            placeholder="Confirm Password"
            icon="lock"
            iconFirst
            error={errors.confirmPassword?.message}
          />
          <div className={`${newPassword.length > 0 ? '!h-[130px]' : ' '} h-[0px] overflow-hidden transition-all ease-in-out duration-100`}>
            <PasswordChecker password={newPassword} />
          </div>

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