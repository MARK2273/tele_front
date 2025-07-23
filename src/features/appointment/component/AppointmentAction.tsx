import { Icon } from '@/stories/Common'
import Modal from '@/stories/Common/Modal/Modal'
import { useState } from 'react'

const AppointmentAction = () => {
    const [open, setOpen] = useState(false)
    return (
        <>
            <div className='flex items-center gap-2.5'>
                <div className='relative cursor-pointer'>
                    <Icon name='doublemessage' className='text-blackdark' />
                </div>
                <div onClick={() => setOpen(true)} className='relative cursor-pointer'>
                    <Icon name='eye' className='text-primarygray' />
                </div>
            </div>
            <Modal
                title={'Appointment Detail'}
                className={''}
                parentClassName={''}
                size={'sm'}
                isOpen={open}
                onClose={() => setOpen(false)}
                closeButton={true}
            >
                <div>
                    Content
                </div>
            </Modal>
        </>
    )
}

export default AppointmentAction