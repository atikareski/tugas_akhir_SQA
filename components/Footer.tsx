export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500">
        <p className="mb-2 font-medium">Drive<span className="text-orange-500">Now</span> &copy; {new Date().getFullYear()}. All rights reserved.</p>
        <p className="text-sm">Platform Rental Kendaraan Terbaik di Indonesia.</p>
      </div>
    </footer>
  );
}
