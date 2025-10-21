import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'

const FindUs = () => {
    return (
        <div>
            <h2 className='font-bold my-4'>Find Us</h2>

            <div className="join join-vertical gap-4 w-full">
                <button className="btn join-item bg-base-100 justify-start "><span className='mr-2'><FaFacebook /></span>Facebook</button>
                <button className="btn join-item bg-base-100 justify-start "><span className='mr-2'><FaInstagram /></span>instagram</button>
                <button className="btn join-item bg-base-100 justify-start"><span className='mr-2'><FaTwitter /></span>Twitter</button>

            </div>
        </div>
    )
}

export default FindUs
