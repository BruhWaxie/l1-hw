import './App.css'

const name = 'Kosterev Maksym'

const url = "https://cdn.pixabay.com/photo/2026/11/30/08/08/08-08-06-743_1280.jpg"
const alt = "A pink flower"

const myFavWeb = {
  name: 'Lando Norris Official Website',
  link: 'https://landonorris.com/'
}

const num1 = Math.floor(Math.random()*100)
const num2 = Math.floor(Math.random()*1000)

const colors = ["Червоний", "Синій", "Зелений"]


function App() {
  return (
    <>
      <h1>{name}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src={url} alt={alt} />
    <hr />
      <span>My favourite website is </span><a href={myFavWeb.link}>{myFavWeb.name}</a>

      <p>Number 1: {num1}</p>
      <p>Number 2: {num2}</p>
      <p><b>Sum: {num1 + num2}</b></p>

      <p>Кольори</p>
      <ul>
        {colors.map(a => {
          return <li>{a}</li>
        })}
      </ul>
    </>
    
    
  )
}

export default App
