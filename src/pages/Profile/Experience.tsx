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
import { MONTHS, YEARS } from '@/constants/CommonConstant';
import FormSelect from '@/components/common/FormSelect';
import LongCard from '@/components/common/LongCard';
import type { FormDataExperienc } from './types';
import CheckboxField from '@/stories/Common/CheckBox';
import { yupResolver } from '@hookform/resolvers/yup';
import { experienceSchema } from './ProfileValidationSchema';

const Experience: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState<String>('');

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
      hospitalName: '',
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

  useEffect(() => {
    if (formData.currentlyWorking) {
      reset({
        ...formData,

        endDate: { month: '', year: '' },
      });
    }
  }, [formData.currentlyWorking]);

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
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Designation
            </label>
            <InputField
              type="text"
              placeholder="Enter Designation "
              {...register('designation', {
                required: 'Designation is required',
              })}
              error={errors.designation?.message}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hospital Name
            </label>
            <InputField
              type="text"
              placeholder="Enter Hospital name"
              {...register('hospitalName')}
              error={errors.hospitalName?.message}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <InputField
              type="text"
              placeholder="Enter location"
              {...register('location')}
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
                name="startDate.month"
                control={control}
                options={MONTHS}
                placeholder="Select start month"
                error={
                  (errors.startDate?.month?.message ||
                    '') as FieldErrors<FormDataExperienc>
                }
                isSearchable={true}
              />

              <FormSelect<FormDataExperienc>
                name="startDate.year"
                control={control}
                options={YEARS}
                placeholder="Select start year"
                error={
                  (errors.startDate?.year?.message ||
                    '') as FieldErrors<FormDataExperienc>
                }
                isSearchable={true}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Date
            </label>
            <div className="grid grid-cols-2 gap-4">
              <FormSelect<FormDataExperienc>
                name="endDate.month"
                control={control}
                options={MONTHS}
                placeholder="Select end month"
                error={
                  (errors.endDate?.month?.message ||
                    '') as FieldErrors<FormDataExperienc>
                }
                isSearchable={true}
                isDisabled={formData.currentlyWorking}
              />

              <FormSelect<FormDataExperienc>
                name="endDate.year"
                control={control}
                options={YEARS}
                placeholder="Select end year"
                error={
                  (errors.endDate?.year?.message ||
                    '') as FieldErrors<FormDataExperienc>
                }
                isSearchable={true}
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
