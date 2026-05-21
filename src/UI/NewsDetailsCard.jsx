import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaArrowLeft, FaEye, FaStar } from "react-icons/fa";

const NewsDetailsCard = ({ newsItem }) => {
  return (
    <div className="max-w-200 mx-auto my-7 border border-gray-200 card bg-base-100 w-full shadow-sm mb-4 ">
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
            <h3 className="text-md font-medium">{newsItem.author.name || "Unknown Author"}</h3>
            <p className="text-xs">{newsItem.author.published_date}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 ">
          <button>
            <CiBookmark size={24} />
          </button>
          <button>
            <CiShare2 size={24} />
          </button>
        </div>
      </div>
      <div className="card-body p-4">
        <figure>
          <Image
            src={newsItem.image_url}
            alt={newsItem.title || "News Image"}
            width={800}
            height={300}
            className="object-cover rounded-sm"
          />
        </figure>
        <h2 className="card-title">{newsItem.title}</h2>
        <p className="">{newsItem.details}</p>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <FaStar className="text-orange-500" />
              <p className="text-sm font-medium">{newsItem.rating.number}</p>
            </div>
            <div className="flex items-center gap-2">
              <FaEye />
              <p className="text-sm font-medium">{newsItem.total_view}</p>
            </div>
          </div>
            <Link
            href={`/category/${newsItem.category_id}`}
          >
            <button className="text-orange-500 font-medium flex items-center gap-1 cursor-pointer">
                <FaArrowLeft />
                See other news in this category
            </button>
          </Link>
          
          
        </div>
      </div>
    </div>
  );
};

export default NewsDetailsCard;
