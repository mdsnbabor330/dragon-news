"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const NavLink = ({ href, children }) => {
    const pathname = usePathname();
    return (
        <div>
            <Link href={href} className={pathname == href ? 'border-b-2 border-red-500 font-medium' : ''}>
                {children}
            </Link>
        </div>
    );
};

export default NavLink;