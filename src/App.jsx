import { use } from 'react'
import './App.css'
import { useState } from 'react'
import { useEffect } from 'react'
import { SongCard } from './components/SongCard'

function App() {

  const [search, setSearch] = useState('')     // Estado para almacenar el texto que escribe el usuario en el input  
  const [songs, setSongs] = useState([])      // Estado para guardar la lista de canciones obtenidas de la API
  const [like, setLike] = useState([])       // Estado para guardar las canciones que el usuario marcó como favoritas (likes)



  // Función asíncrona que hace la petición a la API de iTunes
  const getSongs = async () => {
    try {
      const res = await fetch(`https://itunes.apple.com/search?term=${search}&entity=song&limit=12`)
      if (res.ok) {
       // Si la respuesta es correcta, la convertimos a JSON
        const data = await res.json()
        setSongs(data.results) // Guardamos el resultado en el estado "songs"
        console.log(songs);
      }
    } catch (error) {

    }
  }

 // useEffect se ejecuta cada vez que cambian "search" o "like"
  useEffect(() => {
    getSongs() // Cada vez que el usuario busca algo nuevo, llamamos a la API
  }, [search]) // props se vuelve a ejecutar si cambia search o like


  // aca actuizo el estado de search con lo que escribe el usario
  const handleOnChange = (e) => {
    setSearch(e.target.value)
  }

  // aca esta la funcion que maneja que se le pueda dar like a la song
  const handleOnClickLike = (song) => {
    // Verificamos que la canción no esté ya en la lista de favoritos
    if (!like.some((likedSong) => likedSong.trackId === song.trackId)) { //(likedSong) => likedSong.trackId === song.trackId) voy a mirar si alguna de la like song ya esta en likedSong por el id
      // Si no está, la agregamos al array de favoritos
      setLike([...like, song])
    }

  }

  const handleOnClickDelete = (song) => {
  setLike(like.filter((likedSong) => likedSong.trackId !== song.trackId)) 
}



  return (
    <>

      <form>
        <input type="text" name='search' value={search} placeholder='Search' onChange={handleOnChange} />
        <button>Search</button>
      </form>

      <section>
        {songs.map((song) => (
          <SongCard key={song.trackId} 
          img={song.artworkUrl100} 
          title={song.trackName} 
          artist={song.artistName} 
          likeSong={() => handleOnClickLike(song)}/>
        ))}
      </section>

      <section>
        <h1>liked songs</h1>
        {like.map((song) => (
          <SongCard key={song.trackId}
           img={song.artworkUrl100} 
           title={song.trackName} 
           artist={song.artistName} 
           deleteSong={() => handleOnClickDelete(song)}  /* va con ()=> porque el handle espera un parametro para funcionar que es song  */
           isLiked={like.some((likedSong) => likedSong.trackId === song.trackId)} />    /* validacion para ver si esta like o no por medio del id  */
        ))}                                                                             
      </section>    

    </>
  )
}


export default App
