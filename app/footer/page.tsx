import React from 'react'

function Footer() {
  return <div className='justify-center items-center flex flex-col mt-5 mb-5'>
    <div className='text-sm text-gray-500 text-center  m-2 w-85'>
      By proceeding, you confirm that you have read and agree to our <span className='text-indigo-500 cursor-pointer'>Terms</span> and <span className='text-indigo-500 cursor-pointer'>Condition</span> of service.
    </div>
  </div>
}

export default Footer