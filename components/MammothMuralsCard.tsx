import React from "react";
import { cn } from "@/lib/utils";

interface MammothMuralsCardProps {
  title: string;
  author: string;
  year: string;
  image: string;
  customStyle?: {
    wrapper?: string;
    dotsCustomStyle?: string; // overrides dot colors if provided
    imageStyle?: string;
    imageWrapperStyle?: string;
    infosWrapper?: string;
    titleStyle?: string;
    authorStyle?: string;
    yearStyle?: string;
  };
}

const MammothMuralsCard: React.FC<MammothMuralsCardProps> = ({
  title,
  author,
  year,
  image,
  customStyle,
}) => {
  return (
    <div
      className={cn(
        "text-zinc-900 group overflow-hidden rounded-sm",
        customStyle?.wrapper
      )}
    >
      <div className="bg-black relative">
        {/* Border animation with default dot colors */}
        <div className="absolute w-[105%] top-1/2 left-1/2 -translate-1/2 h-full group-hover:scale-90 transition-transform duration-300 ease-in-out">
          {[
            "top-0 left-0 delay-75 bg-yellow-400",
            "top-0 right-0 delay-100 bg-yellow-400",
            "bottom-0 left-0 delay-150 bg-yellow-400",
            "bottom-0 right-0 delay-200 bg-yellow-400",
          ].map((pos, i) => (
            <div
              key={i}
              className={cn(
                "size-1.5 rounded-full absolute transition-all duration-300 ease-in-out",
                pos,
                customStyle?.dotsCustomStyle // if passed, overrides color/style
              )}
            />
          ))}
        </div>

        {/* Image wrapper */}
        <div
          className={cn(
            "group-hover:scale-75 relative z-30 transition-transform duration-500 ease-in-out overflow-hidden",
            customStyle?.imageWrapperStyle
          )}
        >
          <img
            className={cn(
              "w-full aspect-video object-cover object-center transition-all duration-500 ease-out group-hover:scale-110 group-hover:filter group-hover:sepia-[100%] group-hover:saturate-[600%] group-hover:hue-rotate-[40deg] group-hover:brightness-125 group-hover:contrast-125",
              customStyle?.imageStyle
            )}
            src={image}
            alt={title}
          />
        </div>
      </div>

      {/* Text */}
      <div
        className={cn(
          "mt-2 flex items-center justify-between w-full translate-x-2",
          customStyle?.infosWrapper
        )}
      >
        <div
          className={cn(
            "text-4xl text-red-950 leading-none",
            customStyle?.titleStyle
          )}
        >
          {title}
        </div>
        <div>
          <div className="flex items-center gap-0 text-2xl text-red-950 leading-none">
            <div
              className={cn(
                "px-1 font-beni py-0.5 border border-red-950 rounded-sm font-light relative z-20 bg-amber-100",
                customStyle?.authorStyle
              )}
            >
              {author}
            </div>
            <div
              className={cn(
                "px-1 py-0.5 border border-red-950 rounded-sm font-light relative z-10 -translate-x-2 pl-3",
                customStyle?.yearStyle
              )}
            >
              {year}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MammothMuralsCard;
