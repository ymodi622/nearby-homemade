import React from 'react';
import { useNavigate } from 'react-router-dom';
import constants from '../../helpers/constants';

/**
 * Small/Minimal Tiffin Card (SmallCard)
 * Used in "Nearby Tiffin" sections
 */
export const SmallCard = ({ 
  id, 
  img, 
  name, 
  rating, 
  cuisine, 
  dist, 
  price, 
  type, 
  badge 
}) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(constants.route.providerDetails)}
      className="group bg-surface-container-low rounded-2xl p-3 hover:bg-surface-container transition-all cursor-pointer hover:shadow-md active:scale-[0.98]"
    >
      <div className="relative h-44 rounded-xl overflow-hidden mb-3">
        <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={name} src={img} />
        {dist && (
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold shadow-sm">
            {dist}
          </div>
        )}
        {badge && (
          <div className={`absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-tighter ${badge.color || 'bg-primary text-white'}`}>
            {badge.label}
          </div>
        )}
      </div>
      <div className="px-1">
        <div className="flex justify-between items-start">
          <h4 className="font-bold text-on-surface text-sm line-clamp-1">{name}</h4>
          <div className="flex items-center gap-0.5">
            <span className="material-symbols-outlined text-primary text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="text-[11px] font-bold text-on-surface">{rating}</span>
          </div>
        </div>
        <p className="text-[11px] text-on-surface-variant mt-0.5 line-clamp-1">{cuisine}</p>
        <div className="mt-3 flex items-center justify-between border-t border-outline-variant/10 pt-2">
          {type && (
            <span className="text-[9px] font-bold text-on-secondary-container bg-secondary-container px-2 py-0.5 rounded">
              {type}
            </span>
          )}
          <span className="text-xs font-bold text-primary">{price}</span>
        </div>
      </div>
    </div>
  );
};

/**
 * Medium Tiffin Card (MediumCard)
 * Used in "Curated Searches" sections
 */
export const MediumCard = ({ 
  id, 
  img, 
  name, 
  rating, 
  desc, 
  match, 
  tags = [], 
  price 
}) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(constants.route.providerDetails)}
      className="group relative bg-surface-container-lowest rounded-[2rem] overflow-hidden premium-shadow flex flex-col lg:flex-row h-full border border-outline-variant/10 cursor-pointer hover:bg-surface transition-colors active:scale-[0.99]"
    >
      <div className="lg:w-2/5 relative h-56 lg:h-auto overflow-hidden">
        <img
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          alt={name}
          src={img}
        />
        {match && (
          <div className="absolute top-4 left-4 bg-gradient-to-br from-[#8E4E14] to-[#F4A261] text-white px-3 py-1.5 rounded-full text-xs font-black shadow-lg">
            {match} Match
          </div>
        )}
      </div>
      <div className="lg:w-3/5 p-6 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors">{name}</h3>
            <div className="flex items-center gap-1 bg-surface-container px-2 py-1 rounded-lg">
              <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
              <span className="text-xs font-bold">{rating}</span>
            </div>
          </div>
          <p className="text-on-surface-variant text-sm mt-2 line-clamp-2">{desc}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {tags.map((tag, idx) => (
              <span key={idx} className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded ${tag.color || 'bg-primary-container/20 text-primary'}`}>
                {tag.label}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-on-surface-variant">Starting from</p>
            <p className="text-lg font-black text-on-surface">
              {price}<span className="text-xs font-normal text-on-surface-variant">/meal</span>
            </p>
          </div>
          <button className="bg-on-surface text-surface px-5 py-2.5 rounded-xl font-bold text-xs active:scale-95 transition-all">
            View Details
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
export const LargeCard = ({ 
  id, 
  img, 
  name, 
  rating, 
  reviews, 
  quote 
}) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(constants.route.providerDetails)}
      className="bg-surface p-8 rounded-[2rem] premium-shadow border border-outline-variant/20 flex gap-6 items-start cursor-pointer hover:bg-surface-container-lowest transition-all active:scale-[0.99]"
    >
      <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
        <img className="w-full h-full object-cover" alt={name} src={img} />
      </div>
      <div>
        <h5 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors">{name}</h5>
        <div className="flex items-center gap-1 mt-1">
          <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
            star
          </span>
          <span className="text-xs font-black">{rating}</span>
          <span className="text-[10px] text-on-surface-variant ml-2">({reviews} Reviews)</span>
        </div>
        {quote && (
          <p className="text-xs text-on-surface-variant mt-3 italic leading-relaxed">{quote}</p>
        )}
      </div>
    </div>
  );
};
