import Link from "next/link";
import React from "react";

const LeftSideBar = ({categories, active_id}) => {
  return (
    <div>
      <h2 className="text-lg font-bold border-b border-gray-200 pb-2">All Categories</h2>
      <div className="space-y-3 mt-4">
        {categories.map((category) => (
          <p
            className={` ${active_id===category.category_id ? 'bg-red-100 text-red-500 shadow font-medium':'bg-gray-100 text-black'} text-center py-2 hover:font-medium hover:shadow cursor-pointer transition-all rounded-sm`}
            key={category.category_id}
          >
            <Link className="block" href={`/category/${category.category_id}`}>{category.category_name}</Link>
          </p>
        ))}
      </div>
    </div>
  );
};

export default LeftSideBar;
