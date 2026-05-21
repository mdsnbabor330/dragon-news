import { getNewsDetailsById } from '@/lib/data';
import NewsDetailsCard from '@/UI/NewsDetailsCard';
import React from 'react';

export const generateMetadata = async ({ params }) => {
  const { id } = await params;
  const newsDetails = await getNewsDetailsById(id);

  if (!newsDetails) {
    return {
      title: "News Not Found - Dragon News",
      description: "The requested news article could not be found.",
    };
  }

  return {
    title: `${newsDetails.title} - Dragon News`,
    description: newsDetails.details?.slice(0, 150) || newsDetails.title,
  };
};


const NewsDetails = async ({ params }) => {
    const { id } = await params;
    const newsDetails = await getNewsDetailsById(id);

    if (!newsDetails) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <h1 className="text-3xl font-bold text-gray-800">News item not found</h1>
                <p className="text-gray-500">The news article you are looking for does not exist or has been removed.</p>
                <a href="/" className="btn bg-orange-500 text-white">Back to Home</a>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4">
            <NewsDetailsCard newsItem={newsDetails}></NewsDetailsCard>
        </div>
    );
};

export default NewsDetails;