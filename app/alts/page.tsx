import Image from 'next/image';
import Google from '../images/google.png';
import Apple from '../images/Apple.png';

function Alts() {
  return (
    <div className="flex">
      <Image src={Google} alt="Google" width={50} height={50} className="m-2" />
      <Image src={Apple} alt="Apple" width={50} height={50} className="m-2" />
    </div>
  );
}

export default Alts;
