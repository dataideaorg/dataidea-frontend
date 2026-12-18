import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap min-h-[60vh] py-20">
      <h1 className="text-4xl md:text-5xl">This page does not exist</h1>
      <p className="mt-4">It may have moved when we rebuilt the site.</p>
      <Link href="/" className="btn btn-primary mt-8">Go to the course</Link>
    </div>
  );
}
