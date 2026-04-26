import React from 'react';
import Marquee from 'react-fast-marquee';

const news =[
    {
      "id": 1,
      "title": "Global Markets Rally Amid Economic Recovery Signals",
      "category": "Business",
      "date": "2026-04-25"
    },
    {
      "id": 2,
      "title": "New Technology Trends Transform the Future of AI Development",
      "category": "Technology",
      "date": "2026-04-25"
    },
    {
      "id": 3,
      "title": "Climate Change Talks Show Progress at International Summit",
      "category": "Environment",
      "date": "2026-04-25"
    },
    {
      "id": 4,
      "title": "Major Breakthrough in Renewable Energy Announced by Scientists",
      "category": "Science",
      "date": "2026-04-25"
    },
    {
      "id": 5,
      "title": "Sports Championship Ends with Dramatic Final Match",
      "category": "Sports",
      "date": "2026-04-25"
    },
    {
      "id": 6,
      "title": "Healthcare Advances Improve Patient Outcomes Worldwide",
      "category": "Health",
      "date": "2026-04-25"
    },
    {
      "id": 7,
      "title": "Education System Sees Major Reforms in Digital Learning",
      "category": "Education",
      "date": "2026-04-25"
    },
    {
      "id": 8,
      "title": "Government Announces New Policies to Boost Economy",
      "category": "Politics",
      "date": "2026-04-25"
    }
  ]


const BreakingNews = () => {
  return (
    <div className='flex justify-between gap-4 items-center bg-gray-200 py-4 px-2 container mx-auto'>
      <button className='btn bg-pink-500 text-white'>Latest News</button>
      <Marquee pauseOnHover={true} speed={100}>
       {
        news.map(n => 
           <span key={n.id}>{n.title}</span>
        )
       }
      </Marquee>
    </div>
  );
};

export default BreakingNews;