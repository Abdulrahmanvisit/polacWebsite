import React from 'react';
import { Calendar, MapPin, Search, Filter, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const NewsCard = ({ title, category, date, excerpt, image }: { title: string, category: string, date: string, excerpt: string, image: string, key?: React.Key }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-blue-100 group cursor-pointer"
  >
    <div className="h-56 overflow-hidden relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-4 left-4 bg-police-blue text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
        {category}
      </div>
    </div>
    <div className="p-6">
      <div className="flex items-center space-x-4 text-slate-400 text-xs mb-3 font-bold uppercase tracking-widest">
        <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1" /> {date}</span>
        <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" /> Wudil</span>
      </div>
      <h3 className="text-xl font-bold text-police-blue mb-3 group-hover:text-blue-600 transition-colors leading-tight">
        {title}
      </h3>
      <p className="text-slate-600 text-sm line-clamp-3 mb-6">
        {excerpt}
      </p>
      <div className="flex items-center text-police-blue font-bold text-sm">
        Read Full Article <ChevronRight className="ml-1 w-4 h-4" />
      </div>
    </div>
  </motion.div>
);

export const NewsPage = () => {
  const news: any[] = [
    // ... (news data)
  ];

  return (
    <div className="bg-blue-50/30">
      {/* Header */}
      <div className="bg-police-blue py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Academy News</h1>
              <p className="text-blue-100/80 text-lg">Stay updated with the latest happenings at POLAC Wudil.</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-200" />
                <input 
                  type="text" 
                  placeholder="Search news..." 
                  className="bg-blue-900/50 border-none rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-police-gold outline-none w-64 text-white placeholder:text-blue-300"
                />
              </div>
              <button className="p-3 bg-blue-900/50 rounded-xl hover:bg-blue-900/70 transition-colors">
                <Filter className="w-5 h-5 text-blue-200" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, i) => (
            <NewsCard 
              key={i} 
              title={item.title} 
              category={item.category} 
              date={item.date} 
              excerpt={item.excerpt} 
              image={item.image} 
            />
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-16 flex justify-center space-x-2">
          <button className="w-10 h-10 rounded-lg bg-white border border-blue-100 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-50">1</button>
          <button className="w-10 h-10 rounded-lg bg-police-blue text-white flex items-center justify-center font-bold">2</button>
          <button className="w-10 h-10 rounded-lg bg-white border border-blue-100 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-50">3</button>
          <button className="px-4 h-10 rounded-lg bg-white border border-blue-100 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-50">Next</button>
        </div>
      </div>
    </div>
  );
};
