import { ROUTES } from '@/constants/routePath';
import { Button, Icon } from '@/stories/Common';
import PasswordChecker from '@/stories/Common/PasswordChecker/PaswordChecker';
import PasswordField from '@/stories/Common/PasswordField';

import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

export interface ResetPasswordFormInterface {
  newPassword: string;
  confirmPassword: string;
  oldPassword: string;
}

const ResetPassword = () => {
  const navigate = useNavigate();
  const { register, formState: { touchedFields }, getValues, watch, handleSubmit } = useForm<ResetPasswordFormInterface>({
    mode: 'onChange',
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
      oldPassword: ''
    },
  });
  const newPassword = watch('newPassword');
  const onSubmit = (data: ResetPasswordFormInterface) => {
    console.log(data);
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
          />
          <PasswordField
            {...register('confirmPassword')}
            label="Confirm Password"
            placeholder="Confirm Password"
            icon="lock"
            iconFirst
            error={
              touchedFields.confirmPassword && getValues('newPassword') !== getValues('confirmPassword')
                ? 'Passwords do not match'
                : ''
            }
          />
          <PasswordChecker password={newPassword} />
        </form>
        <div className="flex flex-col gap-4">
          <Button
            variant="filled"
            title="Reset Password"
            className="w-full rounded-10px !font-bold !leading-5"
            onClick={() => navigate(ROUTES.PASSWORDCHANGED.path)}
          />
        </div>
      </div >
    </>
  );
};

export default ResetPassword;
