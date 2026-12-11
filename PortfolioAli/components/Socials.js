import Link from 'next/link';
import { RiLinkedinLine, RiMailLine } from 'react-icons/ri';

const Socials = () => {
  return (
    <div className="flex items-center gap-x-5 text-lg">
      <Link href='https://linkedin.com/in/alirazawebdev' target='_blank' rel='noopener noreferrer' aria-label='LinkedIn' className="hover:text-accent transition-all duration-300"><RiLinkedinLine/></Link>
      <Link href='mailto:alirazavn2342@gmail.com' aria-label='Email' className="hover:text-accent transition-all duration-300"><RiMailLine/></Link>
    </div>
  )
};

export default Socials;
