import axios from 'axios'
import React, { useState, useEffect } from 'react'
import Products from './Products'

const App = () => {
  let [product, setProduct] = useState([])
  useEffect(() => {
    //   fetch('https://fakestoreapi.com/products/1')
    // .then(response => response.json())
    // .then(data => setproduct(data));

    // axios.get('https://fakestoreapi.com/products').then((res) => {
    //   setProduct(res.data)
    // }).catch((err) => {
    //   setProduct(err)
    // })

    async function alproduct() {
      let { data } = await axios.get('https://fakestoreapi.com/products')
      setProduct(data)
    }
    alproduct()
  }, [])


  return (
    <div>
      <h1 className='text-7xl text-center'>Products</h1>
      <div className='grid grid-cols-3 gap-5 mt-8 '>
        {product.map((item) => (
          <Products item={item} />
        ))}
      </div>
    </div>
  )
}

export default App
