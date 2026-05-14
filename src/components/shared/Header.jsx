import React from 'react';
import logo from '@/assets/logo.png'
import Image from 'next/image';
import { compareAsc, format } from "date-fns";


const Header = () => {
    return (
        <div className='py-6 flex flex-col items-center justify-center gap-2'>
            <Image src={logo} width={350} height={200} alt='logo'/>
            <h3 className='text-xl font-medium'>Journalism Without Fear or Favour</h3>
            <p>{format(new Date(), "EEEE, MMMM dd, yyyy")}</p>
        </div>
    );
};

export default Header;