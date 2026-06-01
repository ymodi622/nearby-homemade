import React from "react";
import { useNavigate } from "react-router-dom";
import constants from "../../helpers/constants";

/**
 * Small/Minimal Tiffin Card (SmallCard)
 * Used in "Nearby Tiffin" sections
 */
export const SmallCard = ({ id, img, name, rating, cuisine, dist, price, type, badge }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(constants.route.providerDetails)}
      className="group bg-surface-container-lowest rounded-[2rem] p-4 hover:bg-white transition-all cursor-pointer shadow-sm hover:shadow-[0_10px_30px_rgba(142,78,20,0.06)] active:scale-[0.98] border border-outline-variant/10 hover:border-primary/10"
    >
      <div className="relative h-48 rounded-[1.5rem] overflow-hidden mb-4 bg-surface-container">
        <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={name} src={img} />
        {/* Soft vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        {dist && (
          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase text-on-surface shadow-sm">
            {dist}
          </div>
        )}
        {badge && (
          <div
            className={`absolute bottom-3 left-3 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg backdrop-blur-md ${badge.color || "bg-primary/90 text-white"}`}
          >
            {badge.label}
          </div>
        )}
      </div>
      <div className="px-1">
        <div className="flex justify-between items-start mb-1">
          <h4 className="font-bold font-headline text-on-surface text-base line-clamp-1 group-hover:text-primary transition-colors">{name}</h4>
          <div className="flex items-center gap-1 bg-surface-container-high px-2 py-0.5 rounded-md">
            <span className="material-symbols-outlined text-primary text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              star
            </span>
            <span className="text-[10px] font-black text-on-surface">{rating}</span>
          </div>
        </div>
        <p className="text-xs text-on-surface-variant font-body line-clamp-1">{cuisine}</p>
        <div className="mt-4 flex items-center justify-between border-t border-outline-variant/20 pt-3">
          {type && <span className="text-[9px] font-black tracking-widest text-secondary bg-secondary/10 px-2 py-1 rounded-full">{type}</span>}
          <span className="text-sm font-black text-on-surface font-headline">{price}</span>
        </div>
      </div>
    </div>
  );
};

/**
 * Medium Tiffin Card (MediumCard)
 * Used in "Curated Searches" sections
 */
export const MediumCard = ({ id, img, name, rating, desc, match, tags = [], price }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(constants.route.providerDetails)}
      className="group relative bg-white/80 backdrop-blur-xl rounded-[2.5rem] overflow-hidden shadow-[0_15px_35px_rgba(142,78,20,0.04)] hover:shadow-[0_20px_50px_rgba(142,78,20,0.08)] border border-white flex flex-col lg:flex-row h-full cursor-pointer hover:-translate-y-1 transition-all duration-500 active:scale-[0.99]"
    >
      <div className="lg:w-2/5 relative h-64 lg:h-auto overflow-hidden">
        <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={name} src={img} />
        {/* Editorial color burn overlay */}
        <div className="absolute inset-0 bg-primary/5 mix-blend-color-burn group-hover:bg-transparent transition-colors duration-500"></div>

        {match && (
          <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-md text-primary px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase shadow-lg border border-primary/10">
            {match} Match
          </div>
        )}
      </div>
      <div className="lg:w-3/5 p-8 flex flex-col justify-between relative bg-gradient-to-r from-surface-container-lowest/50 to-transparent">
        <div>
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-2xl font-bold font-headline text-on-surface group-hover:text-primary transition-colors leading-tight pr-4">{name}</h3>
            <div className="flex items-center gap-1 bg-primary/5 border border-primary/10 px-2.5 py-1 rounded-lg shrink-0">
              <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
              <span className="text-xs font-black text-primary">{rating}</span>
            </div>
          </div>
          <p className="text-on-surface-variant text-sm mt-2 line-clamp-3 font-body leading-relaxed">{desc}</p>
          <div className="flex flex-wrap gap-2 mt-5">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full ${tag.color || "bg-primary-container/30 text-primary"}`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between pt-5 border-t border-outline-variant/20">
          <div>
            <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-0.5">Starting from</p>
            <p className="text-xl font-black font-headline text-on-surface">
              {price}
              <span className="text-xs font-normal text-on-surface-variant font-body">/meal</span>
            </p>
          </div>
          <button className="bg-surface-container-low text-on-surface group-hover:bg-primary group-hover:text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-sm group-hover:shadow-lg group-hover:shadow-primary/20 flex items-center gap-2">
            View
            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Large/Hero Tiffin Card (LargeCard)
 * Used in "Top Rated" / Editorial sections
 */
export const LargeCard = ({ id, img, name, rating, reviews, quote }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(constants.route.providerDetails)}
      className="group bg-white/60 backdrop-blur-md p-6 rounded-[2.5rem] shadow-sm hover:shadow-xl border border-white flex gap-6 items-center cursor-pointer hover:-translate-y-1 hover:bg-white transition-all duration-300 active:scale-[0.98]"
    >
      <div className="w-24 h-24 rounded-[1.5rem] overflow-hidden flex-shrink-0 shadow-inner relative">
        <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={name} src={img} />
        <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[1.5rem]"></div>
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h5 className="text-xl font-bold font-headline text-on-surface group-hover:text-secondary transition-colors">{name}</h5>
        </div>
        <div className="flex items-center gap-1.5 mt-1.5">
          <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
            star
          </span>
          <span className="text-xs font-black text-on-surface">{rating}</span>
          <span className="text-[10px] text-on-surface-variant font-bold">({reviews} Reviews)</span>
        </div>
        {quote && (
          <p className="text-xs text-on-surface-variant mt-3 italic font-body leading-relaxed line-clamp-2 pr-4 text-pretty border-l-2 border-secondary/20 pl-3">
            {quote}
          </p>
        )}
      </div>
    </div>
  );
};
