import { Icon } from "@/stories/Common"

export const TodoList = () => {
    return (
        <div className='flex flex-col gap-5'>
            <div className="flex items-center gap-3">
                <div className='flex items-center gap-2.5'>
                    <Icon name='todotimer' className='text-yellow' />
                    <h5 className='text-lg font-bold text-blackdark leading-6'>To Do List</h5>
                </div>
                <div className="flex items-center gap-5">
                    <div className="bg-primary rounded-full flex items-center justify-center w-6 h-6 text-white text-xs font-bold">
                        <span>06</span>
                    </div>
                    <p className="text-base font-normal text-blackdark leading-22px">Complete your pending to do list.</p>
                </div>
            </div>
            {/* when data not found */}
            <div className='flex flex-col gap-2.5 items-center'>
                <Icon name='todolist' className='text-primarygray' />
                <span className='text-base font-normal text-primarygray leading-22px'>You don’t have any to do task.</span>
            </div>
            {/* Todo List   */}
            <div className="grid grid-cols-3 gap-3.5">
                <div className="bg-yellow/10 border border-solid border-yellow rounded-10px p-3.5">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blackdark/12">
                                <Icon name="note" className="text-blackdark" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <h6 className="text-base font-bold leading-22px text-blackdark">Complete Intake Form</h6>
                                <p className="text-sm font-normal leading-18px text-primarygray">Lorem ipsum dolor sit amet.</p>
                            </div>
                        </div>
                        <Icon name="tickcircle" className="text-primary icon-wrapper w-6 h-6" />
                    </div>
                </div>
                <div className="bg-yellow/10 border border-solid border-yellow rounded-10px p-3.5">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blackdark/12">
                                <Icon name="upload" className="text-blackdark" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <h6 className="text-base font-bold leading-22px text-blackdark">Upload Insurance Card</h6>
                                <p className="text-sm font-normal leading-18px text-primarygray">Lorem ipsum dolor sit consecteturr.</p>
                            </div>
                        </div>
                        <Icon name="tickcircleblank" className="text-primary icon-wrapper w-6 h-6" />
                    </div>
                </div>
                <div className="bg-yellow/10 border border-solid border-yellow rounded-10px p-3.5">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blackdark/12">
                                <Icon name="message" className="text-blackdark" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <h6 className="text-base font-bold leading-22px text-blackdark">Post-Session Feedback</h6>
                                <p className="text-sm font-normal leading-18px text-primarygray">Lorem ipsum sit amet consecteturr.</p>
                            </div>
                        </div>
                        <Icon name="tickcircleblank" className="text-primary icon-wrapper w-6 h-6" />
                    </div>
                </div>
                <div className="bg-yellow/10 border border-solid border-yellow rounded-10px p-3.5">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blackdark/12">
                                <Icon name="upload" className="text-blackdark" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <h6 className="text-base font-bold leading-22px text-blackdark">Upload Insurance Card</h6>
                                <p className="text-sm font-normal leading-18px text-primarygray">Lorem ipsum dolor sit consecteturr.</p>
                            </div>
                        </div>
                        <Icon name="tickcircleblank" className="text-primary icon-wrapper w-6 h-6" />
                    </div>
                </div>
                <div className="bg-yellow/10 border border-solid border-yellow rounded-10px p-3.5">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blackdark/12">
                                <Icon name="message" className="text-blackdark" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <h6 className="text-base font-bold leading-22px text-blackdark">Post-Session Feedback</h6>
                                <p className="text-sm font-normal leading-18px text-primarygray">Lorem ipsum sit amet consecteturr.</p>
                            </div>
                        </div>
                        <Icon name="tickcircleblank" className="text-primary icon-wrapper w-6 h-6" />
                    </div>
                </div>
                <div className="bg-yellow/10 border border-solid border-yellow rounded-10px p-3.5">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blackdark/12">
                                <Icon name="note" className="text-blackdark" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <h6 className="text-base font-bold leading-22px text-blackdark">Complete Intake Form</h6>
                                <p className="text-sm font-normal leading-18px text-primarygray">Lorem ipsum dolor sit amet.</p>
                            </div>
                        </div>
                        <Icon name="tickcircle" className="text-primary icon-wrapper w-6 h-6" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TodoList