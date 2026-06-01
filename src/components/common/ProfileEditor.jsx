import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Common Profile Editor Component
 * Used by both Users and Providers
 *
 * @param {Object} props
 * @param {Object} props.formData - Initial form state { username, email, phone, location }
 * @param {function} props.onSave - Callback when save button is clicked
 * @param {boolean} props.isUser - If true, displays user-specific options like sidebar to preferences
 * @param {string} props.title - Title of the section
 */
const ProfileEditor = ({
  initialData = {
    username: "",
    email: "",
    phone: "",
    location: "",
  },
  onSave = () => {},
  isUser = false,
  title = "Profile Settings",
}) => {
  const [formData, setFormData] = useState(initialData);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="w-full max-w-4xl bg-surface-container-lowest rounded-[2rem] premium-shadow border border-outline-variant/10 overflow-hidden">
      <div className="p-8 md:p-12">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black text-on-surface tracking-tight">{title}</h2>
            <p className="text-on-surface-variant mt-1 font-medium">Manage your personal information and security.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/change-password")} // Assuming this route exists or will be created
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-primary text-primary font-bold text-sm hover:bg-primary/5 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-lg">lock_reset</span>
            Change Password
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Username */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant ml-1">Username</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                  person
                </span>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 rounded-2xl py-4 pl-12 pr-4 font-semibold text-on-surface placeholder:text-outline/50 transition-all"
                  placeholder="Enter username"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant ml-1">Email Address</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                  mail
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 rounded-2xl py-4 pl-12 pr-4 font-semibold text-on-surface placeholder:text-outline/50 transition-all"
                  placeholder="Enter email"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant ml-1">Phone Number</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                  call
                </span>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 rounded-2xl py-4 pl-12 pr-4 font-semibold text-on-surface placeholder:text-outline/50 transition-all"
                  placeholder="Enter phone number"
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant ml-1">Location / Address</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                  location_on
                </span>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 rounded-2xl py-4 pl-12 pr-4 font-semibold text-on-surface placeholder:text-outline/50 transition-all"
                  placeholder="Enter your location"
                />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-outline-variant/10 flex justify-end gap-4">
            <button type="button" className="px-8 py-4 rounded-2xl font-bold text-on-surface hover:bg-surface-container transition-colors">
              Discard Changes
            </button>
            <button
              type="submit"
              className="bg-primary text-white px-10 py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95 transition-all text-sm uppercase tracking-widest"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileEditor;
