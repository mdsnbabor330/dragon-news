import React from 'react';
import {MoonLoader } from 'react-spinners';

const loading = () => {
    return (
        <div className='h-90vh w-full flex items-center justify-center'>
            <MoonLoader size={40} color='#f62a2d'/>
        </div>
    );
};

export default loading;