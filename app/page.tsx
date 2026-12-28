import Link from "next/link";
import Card from "./card/page";export default function Home()
{
  return(
<div className="bg-gray-300">
  <h1 className="text-center font-bold mt-20">Welcome to our website</h1>
  <p className="text-center text-red-600">This is our home page.</p>
  <Link href="/hello/Ayesha">
        Say Hello
      </Link>
      <Card/>
</div>
  );
}
