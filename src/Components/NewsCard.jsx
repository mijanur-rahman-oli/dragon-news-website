import React from "react";
import { Eye, Star, Share2 } from "lucide-react";
import { CiBookmark } from "react-icons/ci";

const NewsCard = ({ news }) => {
    const { title, thumbnail_url, author, details, rating, total_view } = news;

    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 overflow-hidden border border-gray-400">

            <div className="flex justify-between items-center  bg-base-200 p-4 ">
                <div className="flex items-center gap-3">
                    <img
                        src={author?.img}
                        alt={author?.name}
                        className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                        <p className="font-medium text-gray-800">{author?.name}</p>
                        <p className="text-xs text-gray-500">
                            {new Date(author?.published_date).toISOString().split("T")[0]}
                        </p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="text-gray-600 hover:text-gray-700">
                        <CiBookmark size={22} />
                    </button>
                    <button className="text-gray-500 hover:text-gray-700">
                        <Share2 size={18} />
                    </button>
                </div>

            </div>


            <h2 className="text-lg font-semibold px-4 pt-3 pb-2 text-gray-900">
                {title}
            </h2>


            <img
                src={thumbnail_url}
                alt={title}
                className="w-full h-60 object-cover"
            />


            <div className="p-4 text-gray-600 text-sm">
                <p className="line-clamp-3 leading-relaxed">
                    {details.slice(0, 180)}...
                </p>
                <button className="text-[#E76F51] font-medium mt-2 hover:underline">
                    Read More
                </button>
            </div>


            <div className="flex justify-between items-center border-t px-4 py-3 text-sm text-gray-600">

                <div className="flex items-center gap-1 text-[#E76F51]">
                    <Star size={16} className="fill-[#E76F51]" />
                    <Star size={16} className="fill-[#E76F51]" />
                    <Star size={16} className="fill-[#E76F51]" />
                    <Star size={16} className="fill-[#E76F51]" />
                    <Star size={16} className="fill-[#E76F51]" />
                    <span className="ml-2 text-gray-700">{rating?.number}</span>
                </div>

                {/* Views */}
                <div className="flex items-center gap-1 text-gray-500">
                    <Eye size={16} />
                    <span>{total_view}</span>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
