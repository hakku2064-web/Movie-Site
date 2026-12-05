import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import moviedetail from '../data/moviedetail';
import './moviedetail.css';
function MovieDetail() {
    const { id } = useParams();
    const movie = moviedetail.find((m) => m.id === Number(id));
    const [activeTab, setActiveTab] = useState('overview');
    if (!movie) {
        return (
            <div className='not-found'>
                <h2>Movie Not Found</h2>
                <Link to='/'>Back To Home</Link>
            </div>
        );
    }
    return (
        <div className='container'>
            <div className='hero-banner' style={{ backgroundImage: `url(${movie.backdrop})` }}>\
                <div className='hero-gradient-overplay'></div>
                <div className='hero-content'>
                    <Link to="/" className='back-link'> Back to Home</Link>
                    <h1 className='movie-title'>{movie.title}</h1>
                    <div className='movie-metadata'>
                        <span className='year'>{movie.year}</span>
                        <span className='rating'>{movie.rating}</span>
                        <span>{movie.rating}</span>
                        <span className='hd-badge'>HD</span>
                    </div>
                    <div className='genres-list'>
                        {movie.genres.join(' . ')}
                    </div>
                    <div className='hero-buttons'>
                        <button className='movie-btn play-btn'>Play</button>\
                        <button className='movie-btn list-btn'>+ Add to My List</button>
                        <button className='movie-btn icon-btn'> </button>

                    </div>
                </div>
                {movie.quote && (
                    <div className='hero-quote-box'>
                        <p>{movie.quote}</p>
                    </div>
                )}
            </div>
            <div className='nav-tab-bar'>
                <button className={activeTab === 'overview' ? 'tab active' : 'tab'}
                    onClick={() => setActiveTab('overview')}
                >
                    Overview

                </button>
                <button className={activeTab === 'similar' ? 'tab active' : 'tab'}
                    onClick={() => activeTab('similar')}>
                    More Movie Like This
                </button>
                <button className='tab'>Trailers & More</button>
                <button className='tab'>Details</button>
            </div>
            <div className='tab-content-area'>
                {activeTab === 'overview' && (
                    <div className='overview-grid'>
                        <div className='cast-crew-info'>
                            <p><strong> Director: </strong>{movie.director}</p>
                            <p><strong> Writer:</strong>{movie.writers}</p>
                            <p><strong> Cast:</strong>{movie.cast}</p>
                            <p><strong> Generes:</strong>{movie.genres}</p>
                            <p><strong> This movie is:</strong>{movie.moods}</p>
                        </div>

                        <div className='about-section'>
                            <h3>About This Movie</h3>
                            <p>{movie.description}</p>
                        </div>

                        {movie.trailer && (
                            <div className='tailer-preview-box'>
                                <h3>Tailers & More</h3>
                               <div className='trailer-card'>
                                 <img src={movie.trailer.thumbnail} alt='Trailer thumbnail' />
                                <div className='play-icon'>Play</div>
                                <div className="trailer-info">
                                    <span>{movie.trailer.title}</span>
                                    <span>{movie.trailer.duration}</span>
                                </div>
                               </div>

                            </div>
                        )}

                    </div>
                )}
                <dv className="more-movie">
                    <h2>More Movies Like This</h2>
                    <div className='sililar-movies'>
                        {movie.similarMovies?.map((similar)=>(
                            <div key={similar.id} className='sililar-card'>
                                <img src={similar.poster} alt={similar.title}/>
                                <p>{similar.title}</p>
                            </div>
                        ))}
                    </div>
                </dv>
            </div>

        </div>
    )
}

export default MovieDetail