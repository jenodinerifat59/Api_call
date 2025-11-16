import React from 'react'

const Products = ({item}) => {
  return (
    <div className="p-1">
  <div
    className="border rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 
               hover:-translate-y-1 bg-white overflow-hidden cursor-pointer"
    key={item.id}
  >
    <img
      src={item.image}
      alt={item.title}
      className="w-full h-56 object-contain p-4 bg-gray-50"
    />

    <div className="p-4 space-y-2">
      <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
        {item.title}
      </h2>

      <p className="text-blue-500 font-bold text-xl">
        ${item.price}
      </p>

      <p className="text-gray-600 text-sm line-clamp-2">
        {item.description.substring(0, 80)}...
      </p>
    </div>
  </div>
</div>

  )
}

export default Products
