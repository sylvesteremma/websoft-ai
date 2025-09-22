import React from 'react';
import Image from 'next/image';

function Successful() {
  return (
    <div className="flex flex-col items-center justify-center mt-10">
      <Image src="/images/check.png" alt="check" width={200} height={200} priority />
    </div>
  );
}

export default Successful;
