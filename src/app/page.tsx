"use client";
import { useState} from "react";
import styles from "@/styles/Home.module.css";
import MoviesCard from "../components/MoviesCard";
import { SpinnerCircular } from "spinners-react";
import { useQuery } from "@tanstack/react-query";


interface Movie {
  imdbID: string;
  Title: string;
  Poster: string;
}

interface MoviesResponse {
  Search: Movie[];
  totalResults: string;
  Response: string;
}

const Home = () => {
  const [inputValue, setInputValue] = useState("");

  const getMovies = async (): Promise<MoviesResponse> => {
    const response = await fetch('https://www.omdbapi.com/?s=marvel&apikey=aa721338')
    if (!response.ok) {
      throw new Error('Something went wrong. Please try again later.')
    }
    const data = await response.json()
    return data
  }

  const { isLoading, isSuccess, isError, error, data, refetch } = useQuery({
    queryKey: ['movies'],
    queryFn: getMovies,
    retry: false,
  })

  const onChangeInputValue = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const renderLoadingView = () => (
    <div className={styles.loaderContainer}>
      <SpinnerCircular
        size={60}
        thickness={100}
        speed={100}
        color="#ff0057"
        secondaryColor="#1c1c1c"
        aria-label="loading"
      />
    </div>
  );

  const renderSuccessView = () => {
    const { Search = [] } = data || {};
    const filteredMovies = Search.filter((eachMovie: { Title: string; }) =>
      eachMovie.Title.toLowerCase().includes(inputValue.toLowerCase())
    );

    return (
      <div className={styles.homePageBgContainer}>
        <h1 className={styles.homePageMainHeading}>Movie Explorer</h1>
        <input
          value={inputValue}
          type="search"
          className={styles.searchInput}
          placeholder="Search Movie Title"
          onChange={onChangeInputValue}
        />
        {filteredMovies.length > 0 ? (
          <ul className={styles.moviesContainer}>
            {filteredMovies.map((eachMovie) => (
              <MoviesCard key={eachMovie.imdbID} eachMovieDetails={eachMovie} />
            ))}
          </ul>
        ) : (
          <div className={styles.noResultContainer}>
            <img
              alt="No Result"
              src="/NoResult.svg"
              className={styles.noResultImage}
            />
            <p className={styles.noResultText}>No Result Found</p>
          </div>
        )}
      </div>
    );
  };

  const renderFailureView = () => (
    <div className={styles.failureContainer}>
      <img src="/500.png" alt="error" width={250} />
      <p className={styles.failureMessage}>
        {(error as Error)?.message}
      </p>
      <button className={styles.retryButton} onClick={() => refetch()}>
        Retry
      </button>
    </div>
  );

  const renderResult = () => {
    if (isLoading) {
      return renderLoadingView()
    }
    else if (isSuccess) {
      return renderSuccessView()
    }
    else if (isError) {
      return renderFailureView()
    }
    else {
      return null
    }
  };

  return <>{renderResult()}</>;
};

export default Home;
