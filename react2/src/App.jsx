import React from 'react'
import pizza from './assets/pizzashop.png'
import Btn from './Companent/Btn'
import croup from './assets/Group 66.png'
import croupp from './assets/Group 4.png'
import pizz from './assets/shourav-sheikh-xLfqx4Psf94-unsplash 1 (1).png'
import pizza1 from './assets/pizza 1.png'
import frie from './assets/fries 1.png'
import shourav from './assets/shourav-sheikh-a66sGfOnnqQ-unsplash 1.png'
import Tn2 from './Companent/tn2';
import Pizza from './Companent/pizza';

const App = () => {
  return (
    <div style={{ maxWidth: '1300px', margin: 'auto' }}>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '30px'
      }}>
        <img src={pizza} alt="" />

        <div style={{
          color: '#A3A3A3',
          fontSize: '14px',
          display: 'flex',
          gap: '30px',
          alignItems: 'center'
        }}>
          <h2>Home</h2>
          <h2>Menu</h2>
          <h2>Events</h2>
          <h2>About us</h2>
        </div>

        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <Btn text="log in" />
          <img src={croupp} alt="" />
        </div>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '40px',
        minHeight: '500px'
      }}>

        <div style={{ maxWidth: '500px' }}>
          <img src={croup} alt="" />

          <p style={{ color: 'grey' }}>
            We will deliver juicy pizza for your family in 30
            minutes, if the courier is late - pizza is free!
          </p>
          <p style={{ color: 'grey' }}>Cooking process:</p>
          <img src={shourav} alt="" />

          <div style={{ display: 'flex', gap: '15px', marginTop: '25px' }}>
            <button style={{
              padding: '12px 40px',
              borderRadius: '20px',
              background: '#FF5D29',
              color: 'white',
              fontSize: '15px',
              border: 'none',
              position:'relative',
              left:'40px'
            }}>
              To order
            </button>

            <button style={{
              padding: '9px 40px',
              borderRadius: '20px',
              color: '#FF5D29',
              fontSize: '15px',
              border: '2px solid #FF5D29',
              background: '#210A01'
            }}>
              Pizza-Menu
            </button>
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          flex: 1
          
        }}>
          <img
            style={{ width: '260px', height: '260px', objectFit: 'contain' ,position:'absolute',top:'660px',left:'640px'}}
            src={frie}
            alt=""
          />

          <img
            style={{ width: '700px', height: '700px', objectFit: 'contain' }}
            src={pizz}
            alt=""
          />

          <img
            style={{ width: '260px', height: '260px', objectFit: 'contain' ,position:'absolute',right:'160px',bottom:'570px'}}
            src={pizza1}
            alt=""
          />
        </div>

      </div>

      <div style={{display:"flex" ,gap:'40px' ,maxWidth:'1200px',margin:'auto'}}>
        <Tn2 text={"Show-all"}/>
         <Tn2 text={"Meat"}/>
          <Tn2 text={"Vegetarian"}/>
           <Tn2 text={"Sea_product"}/>
             <Tn2 text={"Moshroom"}/>
      </div>
      <Pizza/>
    </div>
  )
}

export default App