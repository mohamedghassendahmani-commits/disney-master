import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Header from './components/Header';
import 'bootstrap/dist/css/bootstrap.min.css';
import MovieList from './components/MovieList';
import { useState } from 'react';


function App() {


  const[movies , setMovies]=useState([
       {
        name: "The Lion King",
        posterurl:
        "https://lumiere-a.akamaihd.net/v1/images/p_thelionking_19752_1_0b9de87b.jpeg?region=0%2C0%2C540%2C810",
        description:
        "A young lion prince learns about responsibility and courage.",
        rating:5,
       },
       {
        name: "Frozen",
        posterurl:
        "https://lumiere-a.akamaihd.net/v1/images/p_frozen2_19644_4c4b423d.jpeg?region=0%2C0%2C540%2C810",
        description:
        "Two sisters face magical powers and discover the meaning of true love.",
        rating:5,
       },
       {
        name: "Moana",
        posterurl:
        "https://lumiere-a.akamaihd.net/v1/images/p_moana_20530_214883e3.jpeg",
        description:
        "A brave girl sails across the ocean to save her people.",
        rating:4,
       },
        {
        name: "Aladdin",
        posterurl:
        "https://m.media-amazon.com/images/I/81i1q8WcTjL._AC_UF1000,1000_QL80_.jpg",
        description:
        "A street boy finds a magic lamp and changes his destiny.",
        rating:3,
       },
        {
        name: "Beauty and the Beast",
        posterurl:
        "https://lumiere-a.akamaihd.net/v1/images/p_beautyandthebeast1991_20488_592ec4b5.jpeg",
        description:
        "A girl learns to see beyond appearances.",
        rating:2,
       },
        {
        name: "Tangled",
        posterurl:
        "https://static.wikia.nocookie.net/tangledtheseries/images/3/33/Tangled.jpg/revision/latest?cb=20170329001931",
        description:
        "Rapunzel leaves her tower to discover the world.",
        rating:5,
       }
   ])
   const [text, settext]=useState("");
   const [rate, setrate]=useState(""); 
  return (
    <div>
      <Navbar settext={settext} setrate={setrate}/>
      <Header />
      <MovieList
  movies={movies}
  setMovies={setMovies}
  text={text}
  rate={rate}
/>
    </div>
    
  );
}

export default App;
