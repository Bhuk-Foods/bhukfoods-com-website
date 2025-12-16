import React from 'react';
import { Language } from '../types';
import Plans from '../components/Plans';
import FAQ from '../components/FAQ';
import { TRANSLATIONS } from '../constants';

interface PlansPageProps {
  lang: Language;
}

const PlansPage: React.FC<PlansPageProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  return (
    <div className="pt-24 min-h-screen bg-[#FFF8E1] dark:bg-slate-950 transition-colors duration-500">
       <div className="container mx-auto px-4 pb-16">
         <div className="text-center mb-8 animate-on-scroll">
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 font-bengali-support">
              {lang === 'bn' ? 'আমাদের মিল প্ল্যান' : 'Meal Plans'}
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
              {lang === 'bn' 
                ? 'আপনার লাইফস্টাইল অনুযায়ী সেরা প্ল্যানটি বেছে নিন। বাজার, রান্না বা বাসন মাজার চিন্তা ভুলে যান।' 
                : 'Choose the perfect kitchen substitution plan for your lifestyle. Stop worrying about groceries, cooking, or cleaning.'}
            </p>
         </div>
         
         {/* Reusing the Plans component which contains the grid and logic */}
         <Plans lang={lang} />
         
         {/* Added context for the page */}
         <div className="mt-16 bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-12 shadow-xl border border-orange-100 dark:border-slate-800 animate-on-scroll">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  {lang === 'bn' ? 'কাস্টম প্ল্যান প্রয়োজন?' : 'Need a Custom Plan?'}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 mb-6">
                  {lang === 'bn' 
                    ? 'আপনার যদি বিশেষ কোনো ডায়েট বা বড় পরিবারের জন্য কাস্টমাইজড প্ল্যান লাগে, তবে আমাদের সাথে যোগাযোগ করুন।' 
                    : 'If you have specific dietary requirements or need a customized plan for a large family, we can tailor a solution for you.'}
                </p>
                <a href="https://wa.me/917595923777" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-green-700 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-8.683-2.031-9.667-.272-.099-.47-.149-.669-.149-.198 0-.42.001-.643.001-.223 0-.586.085-.892.411-.307.326-1.173 1.147-1.173 2.798 0 1.651 1.202 3.245 1.37 3.469.168.224 2.366 3.614 5.732 5.067 2.298.992 2.766.795 3.261.745.495-.05 1.583-.647 1.806-1.272.223-.625.223-1.161.156-1.272z"/></svg>
                  Chat on WhatsApp
                </a>
              </div>
              <div className="relative h-64 rounded-xl overflow-hidden shadow-md">
                 <img src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=2070" className="w-full h-full object-cover" alt="Custom Plan" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                 <div className="absolute bottom-4 left-4 text-white font-bold">100% Customized Solutions</div>
              </div>
            </div>
         </div>

         <div className="mt-20 border-t border-orange-200 dark:border-slate-800 pt-16">
            <FAQ lang={lang} />
         </div>
       </div>
    </div>
  );
};

export default PlansPage;