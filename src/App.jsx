
import { useState } from 'react'
import './App.css'

function App() {
  const [dark, setdark] = useState(false)
  const [modal, setmodal] = useState(false)

  return (
    <>
      <header>
        {
          modal && <div className="modal">
            <h1 onClick={() => {

            }}>darkmode</h1>
            <button onClick={() => {

              setmodal(false)
            }}>chiqish</button>
          </div>
        }

        <nav>
          <div className="container">
            <div className="logo">
              <img src="/imgs/Group.png" alt="" />
              <ul className="links">
                <li><a href="">Menu1</a></li>
                <li><a href="">Menu1</a></li>
                <li><a href="">Menu1</a></li>
                <li><a href="">Menu1</a></li>
                <li><a href="">Menu1</a></li>
              </ul>
            </div>
            <div className="btn">
              <button className='btn1'>Login</button>
              <button className='btn2'>register</button>
              <img onClick={(e) => {
                e.preventDefault()
                setmodal(true)
              }} src="/imgs/Shape.png" alt="" />
            </div>
          </div>
        </nav>
        <div className="hero">
          <div className="container">
            <div className="hero-info">
              <h1>Sed Imperdiet Enim</h1>
              <p>Lorem ipsum dolor sit amet consectetur adipiscing Integer id orci sed ante tincidunt</p>
              <div className="but">
                <button className='but1'>LEARN MORE</button>
                <button className='but2'>SEE DETAIL</button>
              </div>
            </div>
            <div className="hero-img">
              <img src="/imgs/Banner1.png" alt="" />
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default App
