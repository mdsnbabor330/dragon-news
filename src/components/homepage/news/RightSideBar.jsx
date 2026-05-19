import React from 'react';
import { FaFacebook, FaGithub, FaGoogle, FaInstagram, FaTwitterSquare } from 'react-icons/fa';

const RightSideBar = () => {
    return (
        <div>
            <div>
            <h2 className="text-lg font-bold ">Login With</h2>
            <div className='space-y-3 my-3'>
                <p className='p-1 flex items-center gap-2 justify-center border border-gray-500 rounded-sm'><FaGoogle/>  Login with Google</p>
                <p className='p-1 flex items-center gap-2 justify-center border border-gray-500 rounded-sm'><FaGithub/>Login with Github</p>
            </div>
            </div>
            <div className='mt-5'>
            <h2 className="text-lg font-medium">Find Us On</h2>
            <div className='border border-gray-500 rounded-sm my-4'>
                <p className='p-3 flex items-center gap-2  border-b border-gray-500'><FaFacebook/> Facebook</p>
                <p className='p-3 flex items-center gap-2  border-b border-gray-500'><FaTwitterSquare/>Twitter</p>
                <p className='p-3 flex items-center gap-2  '><FaInstagram />Instagram</p>
            </div>
            </div>
            <div>
            <h2 className="text-lg font-bold border-b border-gray-200 pb-2">Login With</h2>
            <div>

            </div>
            </div>
            
        </div>
    );
};

export default RightSideBar;