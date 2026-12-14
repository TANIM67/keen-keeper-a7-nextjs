import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24 text-center">
      <h1 className="text-7xl md:text-9xl font-bold text-[#244D3F]">404</h1>
      <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-[#1F2937]">Page Not Found</h2>
      <p className="mt-3 text-[#64748B]">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 bg-[#244D3F] hover:bg-[#1B3A2F] text-white font-semibold px-4 py-3 rounded"
      >
        <i className="fa-solid fa-house"></i>
        Back to Home
      </Link>
    </div>
  );
}
