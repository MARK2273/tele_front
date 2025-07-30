import { Button } from '@/stories/Common';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import Modal from '@/stories/Common/Modal/Modal';
import { InputField } from '@/stories/Common/Input';
import {
  Controller,
  useForm,
  useWatch,
  type FieldErrors,
  type Resolver,
} from 'react-hook-form';
import { dummyData } from './dummyData';
import { MONTHS, YEARS } from '@/constants/CommanConstant';
import FormSelect from '@/components/common/FormSelect';
import CheckboxField from '@/stories/Common/CheckBox';
import { yupResolver } from '@hookform/resolvers/yup';
import { experienceSchema } from './ProfileValidationSchema';
import LongCard from '@/stories/Common/LongCard';
import type { FormDataExperienc } from '../types';
import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';
import { useGetTherapistExperience } from '@/api/therapist';
import { toast } from 'react-toastify';

export const Experience: React.FC = () => {
  // ** Redux **
  const currentUserData = useSelector(currentUser);

  // *** Hooks ***
  const dispatch = useDispatch();

  // ** Vars **
  const { therapist_id } = currentUserData;
  console.log({ therapist_id });

  // *** States ***
  const [experienceData, setExperienceData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState<string>('');
  const formResolver: Resolver<FormDataExperienc> =
    yupResolver(experienceSchema);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    control,
    watch,
    trigger,
    setError,
    clearErrors,
  } = useForm<FormDataExperienc>({
    resolver: formResolver,
    mode: 'onChange',
    defaultValues: {
      designation: '',
      organization: '',
      location: '',
      currentlyWorking: false,
      startDate: {
        month: '',
        year: '',
      },
      endDate: {
        month: '',
        year: '',
      },
    },
  });

  // *** Services ***
  const {
    mutateAsync: getTherapistExperience,
    isPending: isGetTherapistExperienceApiPending,
    error: getTherapistExperienceError,
  } = useGetTherapistExperience();

  const formData = watch();
  const currentlyWorking = useWatch({ control, name: 'currentlyWorking' }); // clean tracking

  const onSubmit = (data: FormDataExperienc) => {
    // Handle form submission (e.g., API call to save experience)
    console.log(data);
    setIsModalOpen('');
    reset();
  };

  const onClose = () => {
    setIsModalOpen('');
    reset({
      currentlyWorking: false,
    });
  };

  const fetchTherapistExperience = async () => {
    try {
      console.log('==========', therapist_id);
      const { data: details }: GetTherapistBasicDetailsResponseType =
        await getTherapistExperience({
          therapist_id,
        });
      if (!getTherapistExperienceError) {
        handleReset(details);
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
      await fetchTherapistExperience();
    };
    fetchData();
  }, []);

  const handSubmitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isValid = await trigger();
    if (
      !currentlyWorking &&
      (!formData.endDate?.month || !formData.endDate?.year)
    ) {
      if (!formData.endDate?.month) {
        setError('endDate.month', {
          type: 'manual',
          message: 'End month is required',
        });
      }
      if (!formData.endDate?.year) {
        setError('endDate.year', {
          type: 'manual',
          message: 'End year is required',
        });
      }
      return;
    } else {
      clearErrors(['endDate.month', 'endDate.year']);
    }

    if (isValid) {
      handleSubmit(onSubmit)(e);
    }
  };

  return (
    <div className="bg-white w-full rounded-xl p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Experience</h3>
        <Button
          variant="filled"
          title="Add New Experience"
          icon={<Plus size={20} />}
          isIconFirst
          className="px-3 py-1.5 rounded-xl"
          onClick={() => setIsModalOpen('ADD')}
          type="button"
        />
      </div>

      <div>
        {dummyData.map((data, index) => (
          <LongCard
            key={`${data.title}-${index}`}
            data={data}
            isEnd={index === dummyData.length - 1}
            isEditable
            onEdit={() => setIsModalOpen('EDIT')}
          />
        ))}
      </div>

      <Modal
        title={`${isModalOpen == 'ADD' ? 'Add' : 'Edit'} Experience`}
        className="rounded-[20px]"
        size="lg"
        isOpen={Boolean(isModalOpen)}
        onClose={onClose}
        closeButton
      >
        <form onSubmit={handSubmitForm} className="grid gap-4">
          <div>
            <InputField
              name="designation"
              register={register}
              type="text"
              label="Designation"
              placeholder="Enter Designation"
              error={errors.designation?.message}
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
              error={errors.location?.message}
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
              <FormSelect<FormDataExperienc>
                name="start_month"
                control={control}
                options={MONTHS}
                placeholder="Select start month"
                error={
                  (errors.startDate?.month?.message ||
                    '') as FieldErrors<FormDataExperienc>
                }
              />

              <FormSelect<FormDataExperienc>
                name="start_year"
                control={control}
                options={YEARS}
                placeholder="Select start year"
                error={
                  (errors.startDate?.year?.message ||
                    '') as FieldErrors<FormDataExperienc>
                }
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Date
            </label>
            <div className="grid grid-cols-2 gap-4">
              <FormSelect<FormDataExperienc>
                name="end_month"
                control={control}
                options={MONTHS}
                placeholder="Select end month"
                error={
                  (errors.endDate?.month?.message ||
                    '') as FieldErrors<FormDataExperienc>
                }
                isDisabled={formData.currentlyWorking}
              />

              <FormSelect<FormDataExperienc>
                name="end_year"
                control={control}
                options={YEARS}
                placeholder="Select end year"
                error={
                  (errors.endDate?.year?.message ||
                    '') as FieldErrors<FormDataExperienc>
                }
                isDisabled={formData.currentlyWorking}
              />
            </div>
          </div>

          <div className="flex justify-end border-t border-gray-300 pt-4 mt-4">
            <Button
              variant="filled"
              title="Save"
              className="rounded-10px w-30"
              type="submit"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Experience;
