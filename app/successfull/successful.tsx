'use client';
import React from 'react';
import Image from 'next/image';
import check from '../images/check.png';

function Successful() {
  return (
    <div className='flex flex-col items-center justify-center mt-10'>
      <Image src={check} alt="check" width={200} height={200} />
    </div>
  );
}

export default Successful;
