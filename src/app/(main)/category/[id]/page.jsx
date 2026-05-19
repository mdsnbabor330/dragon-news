import React from "react";
import LeftSideBar from "@/components/homepage/news/LeftSideBar";
import RightSideBar from "@/components/homepage/news/RightSideBar";
import { getCategories, getNewsCategoryId } from "@/lib/data";
import NewsCard from "@/UI/NewsCard";

const NewsPage = async ({ params }) => {
  const { id } = await params;

  const categories = await getCategories();

  const news = await getNewsCategoryId(id);
  return (
    <div className="grid grid-cols-12 gap-4 max-w-300 mx-auto">
      <div className="col-span-3">
        <LeftSideBar categories={categories} active_id={id}></LeftSideBar>
      </div>
      <div className="col-span-6">
        <h2 className="text-lg font-bold pb-2">
          News by Category
        </h2>
        {news.length > 0 ? (
          news.map((newsItem) => (
            <div key={newsItem._id} className="border border-gray-200 card bg-base-100 w-full shadow-sm mb-4 ">
              <NewsCard newsItem={newsItem}></NewsCard>
            </div>
          ))
        ) : (
          <p>No news found for this category.</p>
        )}
      </div>
      <div className="col-span-3">
        <RightSideBar></RightSideBar>
      </div>
    </div>
  );
};
export default NewsPage;
