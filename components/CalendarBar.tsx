// @ts-nocheck
'use client';
import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

// CalendarBar Component (Integrated)
const CalendarBar = ({ datesList, activeDate, setActiveDate }: any) => {
  const TODAY_DATE = 20; 
  
  const scrollContainerRef = React.useRef(null);
  const dateRefs = React.useRef({});  

  const scrollToDate = (date) => {
    const container = scrollContainerRef.current;
    const dateElement = dateRefs.current[date];
    
    if (container && dateElement) {
      const containerRect = container.getBoundingClientRect();
      const elementRect = dateElement.getBoundingClientRect();
      
      const scrollLeft = elementRect.left - containerRect.left + container.scrollLeft - (containerRect.width / 2) + (elementRect.width / 2);
      
      container.scrollTo({
        left: scrollLeft,
        behavior: 'smooth'
      });
    }
  };

  // Scroll to today's date on mount
  React.useEffect(() => {
    setTimeout(() => {
      scrollToDate(TODAY_DATE);
    }, 100);
  }, []);

  const handleScroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 300; // Scroll multiple date cards at once
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative rounded-lg p-2">
      <div className="flex items-center">
        {/* Left Arrow */}
        <button
          onClick={() => handleScroll('left')}
          className="absolute left-1 z-10 bg-white shadow-md rounded-lg p-1 hover:bg-gray-50 transition-colors border border-gray-200"
        >
          <ChevronLeft className="h-4 w-4 text-gray-600" />
        </button>

        {/* Dates Container - Compact Horizontal */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-1 overflow-x-auto scrollbar-hide px-8"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {datesList.map((dateInfo) => (
            <>
              <button
                key={dateInfo.date}
                ref={el => dateRefs.current[dateInfo.date] = el}
                onClick={() => setActiveDate((pre: any) => ({...pre, activeDate: dateInfo.date}))}
                className={`min-w-[50px] lg:min-w-[60px] px-2 py-1.5 rounded-xl border transition-all duration-200 
                  ${dateInfo.date === activeDate 
                    ? 'bg-gradient-to-r to-secondary-500 from-primary-600 text-white shadow-md' 
                    // : dateInfo.isToday
                    //   ? 'bg-secondary-50 border-secondary-300 text-secondary-700 hover:border-secondary-400'
                    //   : dateInfo.isWeekend
                    //     ? 'bg-gray-100 border-gray-300 text-gray-500 hover:border-gray-400'
                        : 'bg-white border-gray-300 text-gray-700 hover:border-primary-300 hover:bg-primary-50'
                  }
                `}
              >
                <div className="flex flex-col items-center">
                  <span className={`text-[10px] font-semibold uppercase ${dateInfo.date === activeDate ? 'text-secondary-100' : 'text-gray-500'}`}>
                    {dateInfo.day}
                  </span>
                  <span className={`text-base font-extrabold ${dateInfo.date === activeDate ? 'text-white' : ''}`}>
                    {dateInfo.dayNum}
                  </span>
                  {dateInfo.isToday && (
                    <div className={`w-1 h-1 rounded-full mt-0.5 ${dateInfo.date === activeDate ? 'bg-white' : 'bg-secondary-500'}`} />
                  )}
                </div>
              </button>

              {/* <button
                key={dateInfo.date}
                ref={el => dateRefs.current[dateInfo.date] = el}
                onClick={() => setActiveDate((pre: any) => ({...pre, activeDate: dateInfo.date}))}
                style={dateInfo.date === activeDate ? { background: "linear-gradient(to bottom,#06b6d4,#2563eb)", border: "none", color: "#fff" } : {}}
                className={`flex-1 min-w-0 rounded-xl py-2 text-center border transition-all
                            ${dateInfo.date === activeDate ? "shadow-md shadow-cyan-200/50" : "bg-white border-slate-200 text-slate-600 hover:border-cyan-300 hover:text-cyan-600 hover:bg-cyan-50/30"}`}
              >
                <div className="text-[10px] font-semibold leading-none tracking-wide uppercase">{dateInfo.day}</div>
                <div className="text-base font-extrabold leading-tight mt-1">{dateInfo.dayNum}</div>
              </button> */}
            </>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => handleScroll('right')}
          className="absolute right-1 z-10 bg-white shadow-md rounded-lg p-1 hover:bg-gray-50 transition-colors border border-gray-200"
        >
          <ChevronRight className="h-4 w-4 text-gray-600" />
        </button>
      </div>
    </div>
  );
};



export default CalendarBar;