import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaEye, FaStar } from "react-icons/fa";

const NewsCard = ({ newsItem }) => {
  return (
    <div>
      <div className="bg-[#F3F3F3] p-3 flex items-center justify-between ">
        <div className="flex items-center gap-2">
          <Image
            src={newsItem.author.img}
            alt={newsItem.author.name || "Author"}
            width={30}
            height={30}
            className="object-cover rounded-full"
          />
        <div>
          <h3 className="text-md font-medium">{newsItem.author.name}</h3>
          <p className="text-xs">{newsItem.author.published_date}</p>
        </div>
        </div>
        <div className="flex items-center gap-3 ">
          <button>
            <CiBookmark size={24}/>
          </button>
          <button>
            <CiShare2 size={24} />
          </button>
        </div>
      </div>
        <div className="card-body p-4">
          <h2 className="card-title">{newsItem.title || "Untitled News"}</h2>
          <figure>
            <Image
              src={newsItem.image_url || "/default-news.jpg"}
              alt={newsItem.title || "News Image"}
              width={800}
              height={300}
              className="object-cover rounded-sm"
            />
          </figure>
          
          <p className="line-clamp-3">
            {newsItem.details || "No details available."}
          </p>
          <div className="pb-4 border-b border-gray-200">
            <Link href={`/news/${newsItem._id}`} className="text-orange-500 font-medium">
              Read More
            </Link>
          </div>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <FaStar className="text-orange-500" />
              <p className="text-sm font-medium">{newsItem.rating.number}</p>
            </div>
            <div className="flex items-center gap-2">
              <FaEye />
             <p className="text-sm font-medium">{newsItem.total_view}</p>
            </div>
          </div>
        </div>
        
      </div>
  );
};

export default NewsCard;
