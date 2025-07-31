import FormSelect from '@/components/common/FormSelect';
import { MONTHS, YEARS } from '@/constants/CommanConstant';
import { experienceSchema } from '@/features/profile/components/ProfileValidationSchema';
import { Button } from '@/stories/Common';
import CheckboxField from '@/stories/Common/CheckBox';
import { InputField } from '@/stories/Common/Input';
import Modal from '@/stories/Common/Modal/Modal';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Controller,
  useForm,
  type FieldErrors,
  type Resolver,
} from 'react-hook-form';
import type { FormDataExperience } from '../types';
import {
  useCreateTherapistExperience,
  useGetTherapistExperience,
  useUpdateTherapistExperience,
} from '@/api/therapist';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user.ts';
import type {
  GetTherapistBasicDetailsResponseType,
  GetTherapistExperienceResponseType,
  UpdateTherapistExperienceReturnType,
} from '@/api/types.ts';
import type { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import Spinner from '@/stories/Common/Loader/Spinner.tsx';

const AddExperienceModal = (props: {
  experience_id?: string;
  isOpenModal: boolean;
  onClose: (isSubmit?:boolean) => void;
}) => {
  // ** Props **
  const { experience_id, isOpenModal, onClose } = props;

  // ** Redux **
  const currentUserData = useSelector(currentUser);
  const { therapist_id } = currentUserData;

  // ** Hook Form **
  const formResolver: Resolver<FormDataExperience> =
    yupResolver(experienceSchema);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    control,
    watch,
    getValues,
    setValue,
  } = useForm<FormDataExperience>({
    resolver: formResolver,
    mode: 'onChange',
    defaultValues: {
      designation: '',
      organization: '',
      currentlyWorking: false,
      location: '',
      start_month: null,
      start_year: null,
      end_month: null,
      end_year: null,
    },
  });
  const watchData = watch();

  // *** Services ***
  const {
    mutateAsync: getTherapistExperienceApi,
    isPending: isGetTherapistExperienceApiPending,
    error: getTherapistExperienceError,
  } = useGetTherapistExperience();

  const {
    mutateAsync: createTherapistExperienceApi,
    isPending: isCreateTherapistExperienceApiPending,
    error: createTherapistExperienceError,
  } = useCreateTherapistExperience();

  const {
    mutateAsync: updateTherapistExperienceApi,
    isPending: isUpdateTherapistExperienceApiPending,
    error: updateTherapistExperienceError,
  } = useUpdateTherapistExperience();

  const createOrUpdateTherapistExperience = async () => {
    try {
      const vals = getValues();
      const {
        designation,
        organization,
        location,
        start_year,
        start_month,
        end_year,
        end_month,
      } = vals;
      if (experience_id) {
        const { data, message }: { data: UpdateTherapistExperienceReturnType } =
          await updateTherapistExperienceApi({
            experience_id,
            data: {
              designation,
              organization,
              location,
              start_year,
              start_month,
              end_year,
              end_month,
            },
          });
        if (!updateTherapistExperienceError) {
          onClose();
          toast.success(message);
        }
      } else {
        const {
          data,
          message,
        }: { data: GetTherapistBasicDetailsResponseType } =
          await createTherapistExperienceApi({
            therapist_id,
            data: {
              designation,
              organization,
              location,
              start_year,
              start_month,
              end_year,
              end_month,
            },
          });
        if (!createTherapistExperienceError) {
          onClose();
          toast.success(message);
        }
      }
    } catch (error) {
      const axiosError = error as AxiosError;
      const message =
        axiosError.response?.data?.message || 'Something went wrong';
      toast.error(message);
    }
  };

  const fetchExperienceData = async () => {
    try {
      const { data }: { data: GetTherapistExperienceResponseType } =
        await getTherapistExperienceApi({
          experience_id,
        });
      if (!getTherapistExperienceError) {
        const {
          designation,
          location,
          end_year,
          end_month,
          start_month,
          start_year,
          organization,
        } = data;
        reset({
          designation,
          organization,
          location,
          end_year,
          end_month,
          start_month,
          start_year,
          currentlyWorking: !end_month && !end_year,
        });
      }
    } catch (error) {
      const axiosError = error as AxiosError;
      const message =
        axiosError.response?.data?.message || 'Something went wrong';
      toast.error(message);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      if (experience_id) {
        await fetchExperienceData();
      }
    };
    fetchData();
  }, [experience_id]);

  useEffect(() => {
    setValue('end_month', null);
    setValue('end_year', null);
  }, [watchData.currentlyWorking]);

  return (
    <>
      {isGetTherapistExperienceApiPending ? (
        <Spinner />
      ) : (
        <Modal
          title={`${experience_id ? 'Edit' : 'Add'} Experience`}
          className="rounded-[20px]"
          size="lg"
          isOpen={Boolean(isOpenModal)}
          onClose={()=>onClose(false)}
          closeButton
        >
          <form
            onSubmit={handleSubmit(createOrUpdateTherapistExperience)}
            className="grid gap-4"
          >
            <div>
              <InputField
                name="designation"
                register={register}
                type="text"
                label="Designation"
                placeholder="Enter Designation"
                error={errors.designation?.message || ''}
              />
            </div>
            <div>
              <InputField
                name="organization"
                register={register}
                type="text"
                label="Hospital Name"
                placeholder="Enter Hospital name"
                error={errors.organization?.message}
              />
            </div>
            <div>
              <InputField
                name="location"
                register={register}
                type="text"
                label="Location"
                placeholder="Enter location"
                error={errors.location?.message || ''}
              />
            </div>
            <div>
              <Controller
                name="currentlyWorking"
                control={control}
                render={({ field }) => {
                  return (
                    <CheckboxField
                      id="profile-checkbox-currentlyWorking"
                      label={'I Currently Work Here'}
                      labelClass="w-full"
                      labelPlacement={'end'}
                      name={'currentlyWorking'}
                      isChecked={field.value}
                      onChange={field.onChange}
                    />
                  );
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <div className="grid grid-cols-2 gap-4 ">
                <FormSelect<FormDataExperience>
                  name="start_month"
                  control={control}
                  options={MONTHS}
                  placeholder="Select start month"
                  error={
                    (errors.start_month?.message ||
                      '') as FieldErrors<FormDataExperience>
                  }
                />

                <FormSelect<FormDataExperience>
                  name="start_year"
                  control={control}
                  options={YEARS}
                  placeholder="Select start year"
                  error={
                    (errors.start_year?.message ||
                      '') as FieldErrors<FormDataExperience>
                  }
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <div className="grid grid-cols-2 gap-4">
                <FormSelect<FormDataExperience>
                  name="end_month"
                  control={control}
                  options={MONTHS}
                  placeholder="Select end month"
                  error={
                    (errors.end_month?.message ||
                      '') as FieldErrors<FormDataExperience>
                  }
                  isDisabled={watchData.currentlyWorking}
                />

                <FormSelect<FormDataExperience>
                  name="end_year"
                  control={control}
                  options={YEARS}
                  placeholder="Select end year"
                  error={
                    (errors.end_year?.message ||
                      '') as FieldErrors<FormDataExperience>
                  }
                  isDisabled={watchData.currentlyWorking}
                />
              </div>
            </div>

            <div className="flex justify-end border-t border-gray-300 pt-4 mt-4">
              <Button
                variant="filled"
                title="Save"
                className="rounded-10px w-30"
                type="submit"
                isLoading={
                  isCreateTherapistExperienceApiPending ||
                  isUpdateTherapistExperienceApiPending
                }
              />
            </div>
          </form>
        </Modal>
      )}
    </>
  );
};

export default AddExperienceModal;
