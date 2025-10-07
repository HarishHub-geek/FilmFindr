import React from 'react'

const MovieCard = ({ movie :{ title, poster_path,vote_average, release_date, original_language}}) => 
    {
        const link = document.createElement('a');
        link.href = `https://www.google.com/search?q=${title}`;
        link.target = '_blank';

        return (
            <div className='movie-card shadow-blue-500/50'>
                <a href={link.href} target={link.target}>
                    <img className=' transition-transform duration-400 ease-in-out  hover:scale-110 transform cursor-pointer'
                        src={poster_path ? 
                            `https://image.tmdb.org/t/p/w500/${poster_path}` : '/no-movie.png' }
                        alt={title} 
                    /> 
                </a>
                     {/* https://image.tmdb.org/t/p/w500/cm8TNGBGG0aBfWj0LgrESHv8tir.jpg  google search*/} 

                <div className='mt-4 text-white'>
                    <h3 >{title}</h3>
                </div>

                <div className="content">
                    <div className="rating">
                        <img src="star.svg" alt="star-icon" />
                        <p>{vote_average ? vote_average.toFixed(1) : 'N/A'}</p>
                    </div>

                    <span>•</span>
                    <p className='lang'>{original_language}</p>
                    <span>•</span>
                    <p className="year">{release_date ? release_date.split('-')[0] : 'N/A'}</p>
                </div>

            </div>
        )
    }

export default MovieCard