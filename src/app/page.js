import Image from "next/image";
import Link from "next/link";

export default function Home() {

  console.log("nextjs");

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
    
     <h2>welcome to nextjs </h2>
     <p>restaurant Menu you can see
      <button><Link className='bg-red-300 ' href="/menu">this menu</Link></button>
     </p>


    
  </main>
    </div>
  );
}
