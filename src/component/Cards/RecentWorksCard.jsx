import React from 'react'

function RecentWorksCard({image}) {
    return (
        <div className='px-13 py-15 flex items-center justify-center rounded-2xl bg-dark-gray/50 backdrop-blur-xs'>
            <img src={image} alt="" />
        </div>
    )
}

export default RecentWorksCard