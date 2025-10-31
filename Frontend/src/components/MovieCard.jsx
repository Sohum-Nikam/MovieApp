function MovieCard({movie}) {

    function onFavouriteClick() {
        alert("Clicked!");
    }

    return(
        <div className="movie-card">
            <div className="movie-poster">
                <img src ={movie.url} alt={movie.title} />
                <div className="movie-overlay">
                    <button className="favourite-button" onClick={onFavouriteClick} >
                        Gulabi-dil
                    </button>
                </div>
            </div>
        </div>
    )
}
