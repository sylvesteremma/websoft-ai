import Image from 'next/image';
import mypics from '../images/mypics.png';

function Page() {
  return (
    <div className="">
      <Image src={mypics} alt="My Picture" className='h-[100vh] w-full m-1' />
    </div>
  );
}

export default Page;

