import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination'

import { FreeMode, Pagination } from 'swiper'
// icons
import {
  RxDesktop,
  RxMobile,
  RxLightningBolt,
  RxRocket,
  RxPencil2,
  RxArrowTopRight,
} from "react-icons/rx";


// data
const serviceData = [
  {
    icon: <RxDesktop />,
    title: 'Web Development',
    description: 'Fast, scalable web apps built with React.js and Next.js.',
  },
  {
    icon: <RxMobile />,
    title: 'Responsive Design',
    description: 'Mobile-first layouts that work across every browser and device.',
  },
  {
    icon: <RxLightningBolt />,
    title: 'Performance',
    description: 'Caching and lazy loading that cut load times by up to 32%.',
  },
  {
    icon: <RxRocket />,
    title: 'SEO',
    description: 'SEO best practices that grow organic traffic and visibility.',
  },
  {
    icon: <RxPencil2 />,
    title: 'UI/UX Design',
    description: 'Clean, user-friendly interfaces with close attention to detail.',
  },
];


const ServiceSlider = () => {
  return (
    <Swiper
      breakpoints={{
        320: {
          slidesPerView: 1,
          spaceBetween: 15,
        },
        640: {
          slidesPerView: 3,
          spaceBetween: 15,
        },
      }}
      freeMode={true}
      pagination={{
        clickable: true
      }}
      modules={[FreeMode, Pagination]}
      className='h-[240px] sm:h-[340px]'
    >
      {serviceData.map((item, index) => {
        return (
          <SwiperSlide key={index}>
            <div className='bg-[rgba(65,47,123,0.15)] h-max rounded-lg px-6 py-8 flex sm:flex-col gap-x-6 sm:gap-x-0 group cursor-pointer hover:bg-[rgba(98,65,169,0.15)] transition-all duration-300 '>
              {/* icon  */}
              <div className='text-accent text-4xl mb-4'>{item.icon}</div>
              {/* title or description  */}
              <div className='mb-8'>
                <div className='mb-2 text-lg'>{item.title}</div>
                <p className='max-w-[350px] leading-normal  '>{item.description}</p>
              </div>
              {/* arrow */}
              <div className='text-3xl'>
                <RxArrowTopRight className='group-hover:rotate-45 group-hover:text-accent transition-all duration-300'/>
              </div>
            </div>
          </SwiperSlide>
        )
      })}
    </Swiper>);
};

export default ServiceSlider;
