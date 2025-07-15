import { Button } from '@/stories/Common';
import { Plus } from 'lucide-react';
import { useState } from 'react';

import { dummyData } from './dummyData';

import LongCard from '@/components/common/LongCard';
import Modal from '@/stories/Common/Modal/Modal';
import FileUpload from '@/stories/Common/FileUpload/FileUpload';

const License: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState<String>('');
  const [isFileUpladeModalOpen, setIsFileUpladeModalOpen] = useState(false);

  return (
    <div className="bg-white w-full rounded-xl p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">License</h3>
        <Button
          variant="filled"
          title="Add New License"
          icon={<Plus size={20} />}
          isIconFirst
          className="px-3 py-1.5 rounded-xl"
          onClick={() => setIsFileUpladeModalOpen(true)}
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
        isOpen={isFileUpladeModalOpen}
        onClose={() => setIsFileUpladeModalOpen(false)}
        title="Add Licenses"
        size="lg"
        closeButton={true}
      >
        <h3 className="text-sm  my-3">Add Licenses</h3>
        <FileUpload
          multiple={true}
          handelSubmit={(files) => console.log(files)}
          accept={'*/*'}
          className={''}
          NumberOfFileAllowed={2}
        />
      </Modal>
    </div>
  );
};

export default License;
