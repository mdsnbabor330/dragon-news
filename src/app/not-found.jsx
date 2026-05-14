import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div className='h-screen flex flex-col items-center justify-center gap-6'>
            <h1 className='text-4xl font-bold'>Pages Not Found!</h1>
            <Link href={"/"} className='btn btn-primary'>Back To Home</Link>
        </div>
    );
};

export default NotFound;