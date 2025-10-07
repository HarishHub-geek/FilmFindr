import { useState,useEffect } from 'react'
import './App.css'
import Search from './components/Search'
import Spinner from './components/Spinner'
import MovieCard from './components/MovieCard'
import { useDebounce } from 'react-use'
import { updateSearchCount, getTrendingMovies } from './appwrite'
import Logo from './components/Logo'


const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept:'application/json',
    Authorization: `Bearer ${API_KEY} `
  }
}

function App() {
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [searchTerm,setSearchTerm] = useState('');

  const [isLoading,setIsLoading] = useState(false);
  const [errorMessage,setErrorMessage] = useState('');
  const [moviesList,setMoviesList] = useState([]);

  const [trendingMovies, setTrendingMovies ] = useState([]);

  // Debounce the search term to prevent making too many API requests
  // by waiting for the user to stop typing for 500ms
  useDebounce(() => setDebouncedSearchTerm(searchTerm) , 1000 ,[searchTerm] ); //500ms or use {} for setfun

  const fetchMovies = async (query ='') => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const endpoint = query ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        :  `${API_BASE_URL}/discover/movie?sort_by=Popularity.desc`;

      const response = await fetch(endpoint,API_OPTIONS);

      if(!response.ok){
        throw new Error('Failed to fetch movies')
      }
      const data = await response.json();
      //console.log(data);    //to print out all the datas in object(json) format in array

      if(data.Response === 'False'){
        setErrorMessage(data.error || "Failed to fetch movies");
        setMoviesList([]);
        return; //to get out of the fun
      }

      setMoviesList(data.results || [])
      // update the search count if query exists
      if(query && data.results.length > 0){
        await updateSearchCount(query, data.results[0]);
      }
    } catch (error) {
      console.error(`Error fetching movies ${error}`);
      setErrorMessage('Error fetching movies. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchMovies(debouncedSearchTerm); //searchTerm --> debounceSearchTerm
  },[debouncedSearchTerm])

  const loadTrendingMovies = async () => {
    try{
      const movies = await getTrendingMovies();
      
      setTrendingMovies(movies);
    } catch(error){
      console.error(`Error fetching trending movies: ${error}`);
    }
  }

  useEffect(() => {
    loadTrendingMovies();
  },[])

  return (
    <main className='pattern'>
      <Logo />
      <div className='wrapper'>
        <header>
          <img src="../hero.png" alt="Hero Banner" />
          <h1>Find <span className='text-gradient'>Movies</span> You'll Enjoy Without the Hassle</h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        {trendingMovies.length > 0 && (<section className='trending'> 
          <h2>Trending Movies</h2>
          
          <ul>
            {trendingMovies.map((movie,index) => {

              return(
                  <li key={movie.$id}>
                    <p>{index + 1}</p>
                      <img src={movie.poster_url} alt={movie.title} />
                  </li>
              )
            }
              )}
          </ul>
          </section>
          )}

        <section className='all-movies'>
          <h2>All Movies</h2>

          {isLoading ? (
            <Spinner /> 
          ) : errorMessage ? (
                  <p className='text-red-500'>{errorMessage}</p> 
          ) :
            (
              <ul>
                { moviesList.map(movie => 
                    <MovieCard movie={movie} key={movie.id}/>
                )
                }
              </ul>
            )
            
          }
        </section>
      </div>
    </main>
  )
}

export default App
