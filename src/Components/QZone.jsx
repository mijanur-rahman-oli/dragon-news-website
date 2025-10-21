import React from 'react'
import swimming from "../assets/swimming.png"
import classImage from "../assets/class.png"
import playImage from "../assets/playground.png"

const QZone = () => {
    return (
        <div className='bg-base-200 p-6 mt-6'>
            <h2 className='font-bold '>Q-Zone</h2>

            <img src={swimming} alt="" />
            <img src={classImage} alt="" />
            <img src={playImage} alt="" />
        </div>
    )
}

export default QZone
