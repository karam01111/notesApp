import React from 'react'
import { ZapIcon } from 'lucide-react'

const RateLimitedUI = () => {
    return (
        <div className='max-w-6xl mx-auto px-4 py-8'>
            <div className='bg-primary/10 border border-primary/30 rounded-lg shadow-md'>
                <div className='flex flex-col md:flex-row items-center p-6'>
                    <div className='flex-shrink-0 bg-primary/20 p-4 rounded-full mb-4 md:mb-0 md:mr-6'>
                        <ZapIcon className='size-10 text-primary' />
                    </div>
                    <div className='text-center md:text-left'>
                        <h2 className='text-xl font-semibold text-primary mb-2'>Rate Limit Exceeded</h2>
                        <p className='text-base text-primary/80'>You've made too many requests in a short period. Please wait a moment before trying again.</p>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default RateLimitedUI
