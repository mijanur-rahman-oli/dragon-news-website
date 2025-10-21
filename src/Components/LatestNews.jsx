import React from 'react'
import Marquee from 'react-fast-marquee';


const LatestNews = () => {
    return (
        <div className='flex gap-3 items-center bg-base-200 p-3'>
            
            <h2 className='text-base-100 bg-secondary p-2 text-nowrap'>Latest News</h2>
            
            <Marquee className="flex gap-6" pauseOnHover={true} speed={60}>
                <p>Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as...</p>
                <p>Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as...</p>
                <p>Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as...</p>
            </Marquee>

        </div>
    )
}

export default LatestNews;
