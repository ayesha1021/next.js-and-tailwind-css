export default function CardPage() {
 return(
    <div className="max-w-sm mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
     {/* Image */}
     <img src="https://plus.unsplash.com/premium_photo-1697729914552-368899dc4757?q=80&w=812&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
     alt="Dubai"
     className="w-full h-52 object-cover transition duration-500 hover:scale-110"/>
     {/* Card Content */}
     <div className="p-5">
        <h1 className="text-2xl font-bold text-gray-800 hover:text-yellow-300">
            Dubai Holiday Package
        </h1>

        <p className="text-gray-500">Region:Asia</p>

        <p className="text-gray-600 mt-2">
            Explore beautiful places there.
        </p>

        <p className="text-lg font-bold mt-4">
            Price: AED 1500
        </p>

     </div>
     
    </div>
 )
}