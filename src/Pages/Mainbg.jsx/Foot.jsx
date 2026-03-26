import React from 'react'
import { User2Icon } from 'lucide-react'

const Foot = () => {
  return (
    <div className='flex justify-center items-center flex-col gap-y-3'>
      <h2 className='text-lg font-base font-mono'>Contact Us at:</h2>
      <div className='flex gap-2 text-xl font-semibold items-center justify-center py-2'>
        <User2Icon />
        <p>Ecstatic.mani</p></div>
    </div>
  )
}

export default Foot
