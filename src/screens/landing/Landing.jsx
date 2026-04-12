import { memo,  useEffect } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import { useNavigate } from 'react-router-dom';
import constants from '../../helpers/constants';

const Landing = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-surface text-on-surface font-manrope">
      <Header 
        navItems={[
          { label: 'How it Works', href: '#how-it-works' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Support', href: '#support' }
        ]}
        actions={[
          { label: 'Login', onClick: () => navigate(constants.route.login), variant: 'text' },
          { label: 'Signup', onClick: () => navigate(constants.route.registration), variant: 'primary' }
        ]}
      />

      <main>
        {/* Hero Section */}
        <section className="relative px-8 pt-20 pb-32 max-w-7xl mx-auto overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-on-surface mb-8 leading-[1.1]">
                Find Homemade{' '}
                <span className="text-primary italic">Tiffin</span> That Matches Your Taste
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant opacity-90 mb-10 leading-relaxed max-w-xl">
                Discover nearby home-style meal subscriptions personalized to your spice, oil,
                budget, and food preferences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="signature-glow text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary/20 flex items-center justify-center gap-2">
                  Find Tiffin <span className="material-symbols-outlined">search</span>
                </button>
                <button className="bg-surface-container-high text-on-surface px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-highest transition-all">
                  Become a Provider
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl"></div>
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform rotate-2">
                <img
                  className="w-full h-[500px] object-cover"
                  alt="Close-up of a vibrant healthy tiffin meal with lentils, rice, and fresh vegetables in a rustic warm setting"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGC12kiIP1q7YMurhqXqG1TEYSIrlFE4T07fjGBHiHCHMl2r8Q7WMWhmQKwL7TF4B4z3CcmtsmWOx500gmVSZKhGHt6U6wGu_UzC5oPJTIroiJcgKIy7lzByu5cuw2baPApKWrcwuB0a3BpmX6yD1lY92770vC21p7V76b6iAEqh_sNayt30DFwaMzo1dQH9xVjDnbd0m3g7QWWIEiQsu4gcmMm2rRawU6iLLHw_KfPXMD-4DTo0eVQ9ghFys2O2mkwPOKzWVFwnpG"
                />
                <div className="absolute bottom-6 left-6 bg-surface/90 backdrop-blur-md p-4 rounded-2xl shadow-xl max-w-[240px]">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="material-symbols-outlined text-secondary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      verified
                    </span>
                    <span className="text-sm font-bold text-on-surface">AI Matched for You</span>
                  </div>
                  <p className="text-xs text-on-surface-variant font-medium">
                    98% Match based on your low-oil preference.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-surface-container-low py-24 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <span className="label-md tracking-widest text-secondary font-bold uppercase text-sm">
                Process
              </span>
              <h2 className="text-4xl font-bold mt-4 text-on-surface">How It Works</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  icon: 'tune',
                  title: '1. Set Preferences',
                  desc: 'Tell us your spice level, oil preference, and dietary needs.',
                },
                {
                  icon: 'travel_explore',
                  title: '2. Discover Matches',
                  desc: 'Our AI scans local kitchens to find your perfect flavor match.',
                },
                {
                  icon: 'calendar_month',
                  title: '3. Start Subscription',
                  desc: 'Choose your schedule and enjoy fresh home-style meals.',
                },
              ].map((step) => (
                <div key={step.title} className="flex flex-col items-center text-center group">
                  <div className="w-20 h-20 bg-surface rounded-3xl flex items-center justify-center shadow-lg mb-8 group-hover:scale-110 transition-transform duration-300">
                    <span className="material-symbols-outlined text-primary text-4xl">
                      {step.icon}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                  <p className="text-on-surface-variant opacity-80 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why TiffinAI (Bento Style) */}
        <section className="py-24 px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
            <div className="md:col-span-8 bg-primary-container/10 rounded-[2.5rem] p-12 flex flex-col justify-end relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8">
                <span className="material-symbols-outlined text-6xl text-primary/20 group-hover:text-primary transition-colors duration-500">
                  security
                </span>
              </div>
              <div className="relative z-10">
                <h3 className="text-3xl font-extrabold mb-4">Focus on Trust</h3>
                <p className="text-lg text-on-surface-variant max-w-md leading-relaxed">
                  Every provider is manually verified. We audit kitchens to ensure they meet our
                  'Home-Style Health' standards so you can eat worry-free.
                </p>
              </div>
            </div>
            <div className="md:col-span-4 bg-secondary/5 rounded-[2.5rem] p-12 flex flex-col justify-between group">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-secondary text-3xl">psychology</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Hyper-Personalized</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  AI that learns your palate better than you do.
                </p>
              </div>
            </div>
            <div className="md:col-span-5 bg-surface-container-high rounded-[2.5rem] p-12 flex flex-col justify-between group">
              <h3 className="text-2xl font-bold">Health First</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Lower oil, balanced spice, and locally sourced ingredients for every tiffin.
              </p>
              <div className="flex gap-2 mt-4">
                <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-bold">
                  LOW SODIUM
                </span>
                <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-bold">
                  FRESHLY MADE
                </span>
              </div>
            </div>
            <div className="md:col-span-7 bg-on-surface rounded-[2.5rem] p-12 flex items-center justify-between group relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-surface mb-2">Sustainable &amp; Honest</h3>
                <p className="text-surface/70">Support local families, reduce plastic waste.</p>
              </div>
              <div className="absolute -bottom-10 -right-10 opacity-10">
                <span className="material-symbols-outlined text-[12rem] text-surface">eco</span>
              </div>
            </div>
          </div>
        </section>

        {/* Recommendation Highlight */}
        <section className="py-24 px-8 bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
                <span className="material-symbols-outlined text-primary text-sm">auto_awesome</span>
                <span className="text-xs font-bold text-primary tracking-wider uppercase">
                  Matchmaking Feature
                </span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight">
                Your "Best Match" is just a click away.
              </h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Our proprietary TiffinScore™ technology analyzes over 50 data points from cooking
                temperature to oil brand to ensure your subscription feels exactly like home.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">check_circle</span>
                  <span className="font-medium">
                    Personalized Heat-Mapping (Mild to Extra Spicy)
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">check_circle</span>
                  <span className="font-medium">Direct Provider Communication</span>
                </li>
              </ul>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-surface p-8 rounded-[3rem] shadow-2xl border border-surface-container-high relative overflow-hidden">
                <div className="flex flex-col gap-6">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-xl">Best Match For You</h4>
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-[10px] font-black">
                      99% FIT
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <img
                      className="w-32 h-32 rounded-2xl object-cover shadow-md"
                      alt="Close-up of traditional Indian appetizers with chutneys in a high-end food photography style"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxW24DzpvkMSBVJDVK-dnj3g_ReTT-tIS77SwjeR1XyeWbcUiOKaWXkUpBw_HmNg_PPd4Kw-Zpc5E4JRBC3NwMxq0NahHForFxvpE88GlPDyfA6ZGhTXkKQf84nVigsetB3vGtxvnB6Jtac9BfTFzZnNzfWxc1mbT-9nZCFSy15vQb9Niju4AlShJ46Ex8UiqtO3uLldurTio9_F2GBkDu3Xiv_h9bPqT5fD0PTOTKunnRoD6-6AxiKjmLfUXSpNToXXSRVW6g_nQ-"
                    />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-3/4 bg-surface-container-high rounded-full"></div>
                      <div className="h-4 w-1/2 bg-surface-container-high rounded-full"></div>
                      <div className="flex gap-2 pt-2">
                        <div className="h-6 w-16 bg-secondary/10 rounded-full"></div>
                        <div className="h-6 w-16 bg-secondary/10 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-surface-container-low rounded-2xl space-y-3">
                    <div className="flex justify-between text-xs font-bold text-on-surface-variant">
                      <span>Spice Intensity</span>
                      <span>Med-Low</span>
                    </div>
                    <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                      <div className="w-1/3 h-full bg-primary"></div>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-on-surface-variant">
                      <span>Health Score</span>
                      <span>Excellent</span>
                    </div>
                    <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                      <div className="w-[85%] h-full bg-secondary"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Providers */}
        <section className="py-24 px-8 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-bold">Featured Nearby Providers</h2>
              <p className="text-on-surface-variant mt-2">
                The highest-rated kitchens in your local community.
              </p>
            </div>
            <button className="text-primary font-bold flex items-center gap-2 group">
              View all providers{' '}
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdqUt20M63gEM5yU_DKIMQnau-MunwlSXrhon0TJN-CtiMUffo7AqbgUoz7VRQ3SDzdXpLcjfbudu_v4HghaOFI0_6OkgoJ9hOL36ukitvkyo802MjP2vE5sqLc1D9KuoKNPPlDbibddWbge6CTJA8eNutVqJ6KtrAdu4RJur4x-uws7A4Wz0px3Ux0Mx_BMkiHJ07g2DuzU09plTwgvP6fxvEAVaTQNpcXlxNCc1pLXpJ-VNrzPQcTARQjRLFubbsBexa5DWX7_sI',
                name: "Shanti's Kitchen",
                cuisine: 'Authentic Gujarati Thali',
                rating: '4.9',
              },
              {
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJW8-Cr4ueUtMWwGQIpZCfyLCSznV9P7K5VLzC_2zeq6NPmuL6i2FLm1enlfbA6Na7WcSfMfu_gQ6No06O3VpmQFpfWwvIADGMT2n1cB6u5LrGw9OzvYRtGevEwE1qIzdGkoE32GtgNOzj9pNwEwnZ-EMsV3blINpKWujEUjIMDOe1zKkP6_hb8C1xNiTIT9os1-oTFBUYDZVjCBNp43APkdbMVDlmqWBHrYb9n9wKHxlgLrDZg3m2llUD0X3zMq5fq_S5eRYY8-vE',
                name: "Amma's Blessings",
                cuisine: 'South Indian Special',
                rating: '4.8',
              },
              {
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqCivwRIhRhvgQ5zTs-9Jq1jugv3QvOUDkNgvp3grERviB9LNaRbuC5sNpC3D2rdGa7LI93MzHt1lk2OFCNJFLLbM4SFAHQrY8v9awK8bg53rJlKfmEWPvjTG0y9fQJXEIZ7qtLxUNo7Z09w4CHlC8M9JRuLsS0PNV6hb2HU1nfLEy5gaukTIefKCVg_3OaBJNk2W-t-sm5fOtO0XPLyYsDuGX3BEVUEeskDJmd4I3ygRuHREX3rpIEq2ZGjxB3mcbyh7lZVHtHudV',
                name: 'Modern Desi',
                cuisine: 'Low-Oil North Indian',
                rating: '4.7',
              },
            ].map((provider) => (
              <div
                key={provider.name}
                className="bg-surface rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-surface-container-high/30"
              >
                <img
                  className="w-full h-56 object-cover"
                  alt={provider.name}
                  src={provider.img}
                />
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{provider.name}</h3>
                      <p className="text-sm text-on-surface-variant">{provider.cuisine}</p>
                    </div>
                    <div className="flex items-center bg-secondary/10 px-2 py-1 rounded-lg">
                      <span
                        className="material-symbols-outlined text-secondary text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span className="text-sm font-bold text-secondary ml-1">
                        {provider.rating}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-6">
                    <span
                      className="material-symbols-outlined text-primary text-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      verified
                    </span>
                    <span className="text-xs font-bold text-primary uppercase tracking-tighter">
                      Verified Provider
                    </span>
                  </div>
                  <button className="w-full py-3 bg-surface-container text-on-surface rounded-xl font-bold hover:bg-primary-container hover:text-white transition-all">
                    View Menu
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16">Trusted by Thousands</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  quote:
                    '"As a busy student, TiffinAI has been a lifesaver. The oil-control preference is real—the food actually tastes like what my mom makes back home."',
                  name: 'Rahul S.',
                  role: 'Post-Grad Student',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_nIHqzzrrExFN7sFYur2hPhn3Hu2i5lMEyqDmC3XLAP-IS-CS96umqMNjxweo1bZ8x0rmO5559OxuBmQObAUxPKtQtRGNHIHe7yWS-CcIyVN7OiVVFgglRy3sHRAD7oyakwWRIzf43wMFYxvDWyRtkQzzwTTnyC93gyqC3r1RPTwtyzks_MoKQNwJLXTd4fdj0Va2lc244iGO88_XXKG2I0mqzb50pGo7Wtfjaa1t9pn87Bwd4ivpLl_TIGF9b_7A-GleK_ZeijGO',
                },
                {
                  quote:
                    '"The recommendation engine is spooky good. It found a provider two blocks away who specializes in the exact mild South Indian breakfast I love."',
                  name: 'Priya M.',
                  role: 'Tech Professional',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJu8okc5-i1b9OYYLk8cTr6miKmKjJuCB5FrBR1Y5Es86uWR0U778B9K4sMyi4nSGpI-dbVDLKxZdYRtJi-SUO4wLGhDrL6Re8wjHCzbwwLiZBXpS0lM8YkBDXhopBkrpHpqHHrN_XhXAhYT9PmgPgrKSXYewBvXhps7I7EBacevJM1NnAH3JI4R9zKlBShD21AKCIFcYrw33PVElyxohk0ElEAxFQIkvSdLvi1Ku54hIGw5-6bfB0GEOOa_mgYNSrc4X8T-3k_ueU',
                },
                {
                  quote:
                    '"Finally, an app that doesn\'t just treat food as \'orders\'. TiffinAI treats it as nourishment. Verified badges give me peace of mind."',
                  name: 'Arjun K.',
                  role: 'Entrepreneur',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByUmpxCR6wuK1eL3eCReNoxgVkNQGz-ji6OuLLfpcOcaCdpCIj4IxSNqfSehJD6jF4-1PZVrJgVi3R3DxW5N-Cp8_hIxqyemDQ53ZQTwBD-dWX0yI4lwkup0xSfUQn_yOqeFI9BldehvHf1ubXDpDNDnwW3bo0bH7vleBzeU8N0dtTEts5OBHDfyYJ7kpOJEWgu2f7qOnPCL9QWDxz1243pVA4dwkJm43qn82MogTfkjPO6CgMwHTCARppi5piST7nwnnsb_e6K6re',
                },
              ].map((t) => (
                <div key={t.name} className="bg-surface p-8 rounded-[2rem] shadow-sm">
                  <div className="flex gap-1 text-primary-container mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="text-on-surface-variant leading-relaxed mb-6 italic">{t.quote}</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-surface-container-high rounded-full overflow-hidden">
                      <img className="w-full h-full object-cover" alt={t.name} src={t.img} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{t.name}</h4>
                      <p className="text-xs text-on-surface-variant">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 px-8">
          <div className="max-w-5xl mx-auto signature-glow rounded-[3rem] p-16 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-5xl font-black mb-6">Ready for a Taste of Home?</h2>
              <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
                Join thousands of students and professionals who have found their perfect tiffin
                match.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="bg-white text-primary px-10 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-low transition-all shadow-lg">
                  Start Matching
                </button>
                <button className="bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/30 transition-all">
                  Become a Provider
                </button>
              </div>
            </div>
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <svg
                className="w-full h-full"
                viewBox="0 0 200 200"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M47.7,-64.5C61.4,-56.3,71.7,-41.8,77.3,-26.1C82.9,-10.4,83.9,6.4,78.2,20.4C72.6,34.5,60.2,45.8,47.1,55.3C34,64.8,20.1,72.4,5.4,71.5C-9.3,70.5,-24.8,61,-37.8,51.1C-50.8,41.2,-61.3,30.8,-66.4,18.1C-71.4,5.4,-70.9,-9.5,-65.4,-22.8C-59.8,-36.1,-49.2,-47.9,-36.9,-56.7C-24.6,-65.6,-10.6,-71.5,4.3,-72.1C19.2,-72.7,33.9,-72.6,47.7,-64.5Z"
                  fill="#FFFFFF"
                  transform="translate(100 100)"
                />
              </svg>
            </div>
          </div>
        </section>
      </main>

      <Footer 
        sections={[
          {
            title: "Company",
            links: [
              { label: "How it Works", href: "#" },
              { label: "Pricing", href: "#" },
              { label: "Support", href: "#" }
            ]
          },
          {
            title: "Legal",
            links: [
              { label: "Privacy Policy", href: "#" },
              { label: "Terms of Service", href: "#" },
              { label: "Cookie Policy", href: "#" }
            ]
          },
          {
            title: "Contact",
            links: [
              { label: "hello@tiffinai.com", href: "mailto:hello@tiffinai.com" }
            ]
          }
        ]}
      />
    </div>
  );
}
export default memo(Landing);
