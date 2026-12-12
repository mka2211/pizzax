import React, { useState } from 'react'
import '../llo.css'

const Pizza = () => {

  let [data] = useState([
    {
      id: 1,
      name: 'Italian',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300',
      price: 8.35
    },
    {
      id: 2,
      name: 'Venecia',
      image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=300',
      price: 7.35
    },
    {
      id: 3,
      name: 'Meat',
      image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=300',
      price: 9.35
    },
    {
      id: 4,
      name: 'Cheese',
      image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=300',
      price: 8.35
    }
  ])

  return (
    <div className="pizza-container">

      {data.map((el) => (
        <div className="pizza-card" key={el.id}>

          <img src={el.image} alt="" />

          <h2>{el.name}</h2>

          <div>Onion, tomato, cheese, olives...</div>

          <div className="sizes">
            {[22, 28, 33].map((item) => (
              <button>{item}</button>
            ))}
          </div>

          <div className="price">
            <h3>{el.price}$</h3>

            <div className="counter">
              <button>-</button>
              <div>1</div>
              <button>+</button>
            </div>
          </div>

          <button className="order">Order Now</button>

        </div>
      ))}

    </div>
  )
}

export default Pizza