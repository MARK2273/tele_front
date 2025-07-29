import LoginImage1 from '@/assets/images/login_image1.png';
import LoginImage2 from '@/assets/images/login_image2.png';
import LoginImage3 from '@/assets/images/login_image3.png';
import LoginImage4 from '@/assets/images/login_image4.png';
import LoginImage5 from '@/assets/images/login_image5.png';
import { Icon, Image } from '@/stories/Common';

export const LeftContent = () => {
    return (
        <div className="h-full bg-greendarklight p-10 relative">
            <div className="absolute left-2/4 top-2/4 -translate-2/4">
                <div className="relative w-[478px] h-[478px] rounded-full border border-primary/20 flex items-center justify-center">
                    <div className='absolute -top-1 left-24'>
                        <Image imgPath={LoginImage1} />
                    </div>
                    <div className='absolute right-8 top-9'>
                        <Image imgPath={LoginImage2} />
                    </div>
                    <div className="relative w-[336px] h-[336px] rounded-full border border-primary/20 flex items-center justify-center">
                        <div className='absolute -bottom-3 right-[75px]'>
                            <Image imgPath={LoginImage5} />
                        </div>
                        <div className='absolute bottom-16 -left-3.5'>
                            <Image imgPath={LoginImage4} />
                        </div>
                        <div className="relative w-[196px] h-[196px] rounded-full border border-primary/20 flex items-center justify-center">
                            <div className='absolute top-0 right-0'>
                                <Image imgPath={LoginImage3} />
                            </div>
                            <Icon name='smallLogo' />
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex items-end justify-center h-full">
                <div className="flex flex-col gap-2.5">
                    <h4 className="text-xl font-bold leading-7 text-blackdark">Lorem ipsum dolor sit amet Habitasse malesuada purus massa
                    </h4>
                    <p className="text-base leading-6 font-normal text-blackdark">Lorem ipsum dolor sit amet consectetur. Habitasse malesuada purus massa leo dignissim diam at. Risus pellentesque lectus dictum facilisi ullamcorper cursus lorem.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default LeftContent