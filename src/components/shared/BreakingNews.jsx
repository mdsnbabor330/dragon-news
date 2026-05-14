import React from 'react';
import Marquee from 'react-fast-marquee';

const news=[
    {
        id:1,
        title:'Breacking News: Major Event Unfolds in the City',
    },
    {
        id:2,
        title:'Breaking News: New Technology Revolutionizes Industry',
    },
    {
        id:3,
        title:'Breaking News: Sports Team Wins Championship',
    },
    {
        id:4,
        title:'Breaking News: Politician Announces New Policy',
    }
]


const BreakingNews = () => {
    return (
        <div className='bg-gray-100 font-bold py-3 px-2 max-w-300 mx-auto 
        flex items-center gap-2 justify-between'>
            <button className='btn bg-red-500 h-8 text-white'>Latest</button>
            <Marquee pauseOnHover={true} >
                {news.map((Item) => (
                    <p key={Item.id} className='mx-4 font-medium'>
                        {Item.title}
                    </p>
                ))}
            </Marquee>
        </div>
    );
};

export default BreakingNews;