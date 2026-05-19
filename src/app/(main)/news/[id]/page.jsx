import { getNewsDetailsById } from '@/lib/data';
import NewsDetailsCard from '@/UI/NewsDetailsCard';
import React from 'react';

export const generateMetadata = async ({ params }) => {
  const { id } = await params;
  const newsDetails = await getNewsDetailsById(id);

  return {
    title: newsDetails.title,
    description: newsDetails.description,
  };
};


const NewsDetails = async ({ params }) => {
    
    const { id } = await params;

    const newsDetails = await getNewsDetailsById(id);

    return (
        <div>
            <NewsDetailsCard newsItem={newsDetails}></NewsDetailsCard>
        </div>
    );
};

export default NewsDetails;