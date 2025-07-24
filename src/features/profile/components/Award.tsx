import { Button } from '@/stories/Common';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { dummyAwardsData } from './dummyData';
import Modal from '@/stories/Common/Modal/Modal';
import AwardLogo from '../../../assets/svg/Awards.svg';
import { useForm, type FieldErrors, type Resolver } from 'react-hook-form';
import type { FormDataAwards } from './types';
import { InputField } from '@/stories/Common/Input';
import FormSelect from '@/components/common/FormSelect';
import { MONTHS, YEARS } from '@/constants/CommanConstant';
import { yupResolver } from '@hookform/resolvers/yup';
import { awardSchema } from './ProfileValidationSchema';
import TextArea from '@/stories/Common/Textarea/Textarea';
import LongCard from '@/stories/Common/LongCard';

const Awards: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState<String>('');
  const formResolver: Resolver<FormDataAwards> = yupResolver(awardSchema);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    control,
  } = useForm<FormDataAwards>({
    resolver: formResolver,
    mode: 'onChange',
    defaultValues: {
      awardName: '',
      associatedWith: '',
      issuer: '',
      date: '',
      description: '',
      issueDate: {
        month: '',
        year: '',
      },
    },
  });

  const onSubmit = (data: FormDataAwards) => {
    console.log(data);
    setIsModalOpen('');
    reset();
  };

  return (
    <div className="bg-white w-full rounded-xl p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Awards</h3>
        <Button
          variant="filled"
          title="Add New Award"
          icon={<Plus size={20} />}
          isIconFirst
          className="px-3 py-1.5 rounded-xl"
          onClick={() => setIsModalOpen('ADD')}
          type="button"
        />
      </div>

      <div>
        {dummyAwardsData.map((data, index) => (
          <LongCard
            key={`${data.title}-${index}`}
            data={{ ...data, logo: AwardLogo }}
            isEnd={!(index < dummyAwardsData.length - 1)}
            isEditable
            onEdit={() => setIsModalOpen('EDIT')}
          />
        ))}
      </div>
      <Modal
        title={`${isModalOpen == 'ADD' ? 'Add' : 'Edit'} Award`}
        className="rounded-[20px]"
        size="lg"
        isOpen={Boolean(isModalOpen)}
        onClose={() => setIsModalOpen('')}
        closeButton
      >
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
          <div>
            <InputField
              name="awardName"
              register={register}
              label='Award Name'
              type="text"
              placeholder="Enter Award Name"
              error={errors.awardName?.message}
            />
          </div>

          <div>
            <InputField
              name="associatedWith"
              register={register}
              label="Associated with"
              type="text"
              placeholder="Enter associated field"
              error={errors.associatedWith?.message}
            />
          </div>

          <div>
            <InputField
              name="issuer"
              label="Issuer"
              register={register}
              type="text"
              placeholder="Enter issuer name"
              error={errors.issuer?.message}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Issue Date
            </label>
            <div className="grid grid-cols-2 gap-4">
              <FormSelect<FormDataAwards>
                name="issueDate.month"
                control={control}
                options={MONTHS}
                placeholder="Select Month"
                error={
                  errors?.issueDate?.month
                    ?.message as FieldErrors<FormDataAwards>
                }
                isSearchable={true}
              />
              <FormSelect<FormDataAwards>
                name="issueDate.year"
                control={control}
                options={YEARS}
                placeholder="Select Year"
                error={
                  errors?.issueDate?.year
                    ?.message as FieldErrors<FormDataAwards>
                }
                isSearchable={true}
              />
            </div>
          </div>

          <div className="">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <TextArea
              name="description"
              register={register}
              rows={4}
              placeholder="Enter description (max 500 characters)"
              className={`w-full px-3 py-2 border-primarylight focus:outline-0  border rounded-10px ${errors.description ? 'border-red-500' : ''}`}
            />
            {errors.description && (
              <p className="text-red-500 text-xs mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="flex justify-end border-t border-gray-300 pt-4 mt-4">
            <Button
              variant="filled"
              title="Save Changes"
              className="rounded-10px w-40"
              type="submit"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Awards;