import { memo } from "react";

import { useFormContext } from "react-hook-form";

const MAX_IMAGES = 10;

const MediaStep = () => {
  const { watch, setValue } = useFormContext();
  const images = watch("images") || Array(MAX_IMAGES).fill(null);
  const uploadedImages = images.filter((img) => img !== null);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const next = [...images];
      const nextIndex = next.indexOf(null);
      if (nextIndex !== -1) {
        next[nextIndex] = reader.result;
        setValue("images", next);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = (indexToRemove) => {
    const remaining = uploadedImages.filter((_, idx) => idx !== indexToRemove);
    while (remaining.length < MAX_IMAGES) {
      remaining.push(null);
    }
    setValue("images", remaining);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="text-center space-y-2 mb-10">
        <h3 className="text-2xl font-black">Kitchen Gallery</h3>
        <p className="text-sm text-on-surface-variant">Add up to {MAX_IMAGES} high-quality photos to build trust.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-on-surface-variant ml-1">Uploaded Previews</h4>
          {uploadedImages.length === 0 ? (
            <div className="p-8 border-2 border-dashed border-outline-variant/20 rounded-[2rem] text-center text-on-surface-variant/60 text-sm italic">
              No photos uploaded yet.
            </div>
          ) : (
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
              {uploadedImages.map((img, idx) => (
                <div
                  key={idx}
                  className="relative flex items-center justify-between p-4 bg-white border-2 border-primary/10 rounded-2xl shadow-sm transition-all animate-in fade-in"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center overflow-hidden bg-primary/5 border border-outline-variant/10">
                      <img src={img} className="w-full h-full object-cover" alt={`Food Preview ${idx + 1}`} />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-0.5">PHOTO #{idx + 1}</span>
                      <span className="font-bold text-xs text-on-surface-variant">Image Uploaded</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
                  >
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-on-surface-variant ml-1 font-medium">Upload Area</h4>
          {uploadedImages.length < MAX_IMAGES ? (
            <label className="relative flex flex-col items-center justify-center p-10 bg-surface-container-low border-2 border-dashed border-outline-variant/30 hover:border-primary/40 rounded-[2rem] cursor-pointer transition-all min-h-[220px] text-center">
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 text-primary">
                <span className="material-symbols-outlined text-3xl">add_a_photo</span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-1">
                PHOTO #{uploadedImages.length + 1}
              </span>
              <span className="font-bold text-sm text-on-surface-variant">Click to Upload</span>
              <span className="text-[10px] text-on-surface-variant/60 mt-1">JPG or PNG (max 5MB)</span>
            </label>
          ) : (
            <div className="p-8 bg-green-50 border border-green-200 rounded-[2rem] text-center">
              <span className="material-symbols-outlined text-green-600 text-4xl mb-2">task_alt</span>
              <p className="font-bold text-green-800">Maximum photos uploaded!</p>
              <p className="text-xs text-green-700/80 mt-1">Remove an existing photo if you want to upload another.</p>
            </div>
          )}
        </div>
      </div>

      <div className="p-8 bg-surface-container-lowest rounded-[2.5rem] border border-outline-variant/20 flex gap-6 mt-12">
        <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-yellow-600">lightbulb</span>
        </div>
        <div>
          <h4 className="font-black mb-2">Photo Checklist</h4>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Ensure photos show portion size accurately. Use clean plates and natural light—kitchens with 4+ hygiene and thali photos get 40% more
            3-day trials.
          </p>
        </div>
      </div>
    </div>
  );
};

export default memo(MediaStep);
