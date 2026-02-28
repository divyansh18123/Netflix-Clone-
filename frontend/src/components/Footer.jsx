import React from 'react'

const Footer = () => {
    return (
        <div className='text-gray-500 md:px-10 pt-5 bg-gray-950'>
            <p className='pb-5'>Questions? Call 999999999999</p>
            
            <div className='grid grid-cols-2 md:grid-cols-4 text-sm pb-10 max-x-5xl'>
            <ul className='flex flex-col space-y-2'>
                <li>FAQ</li>
                <li>Investor Relations</li>
                <li>Privacy</li>
                <li>Speed Test</li>
            </ul>
            <ul className='flex flex-col space-y-2'>
                <li>Help Centre</li>
                <li>Jobs</li>
                <li>Cookie Preferences</li>
                <li>Legal Notices</li>
            </ul>
            <ul className='flex flex-col space-y-2'>
                <li>Account</li>
                <li>Ways to Watch</li>
                <li>Corporate Information</li>
                <li>Only on Netflix</li>
            </ul>
            <ul className='flex flex-col space-y-2'>
                <li>Media Centre</li>
                <li>Terms of Use</li>
                <li>Contact Us</li>
            </ul>
            </div>
        </div>
    )
}

export default Footer