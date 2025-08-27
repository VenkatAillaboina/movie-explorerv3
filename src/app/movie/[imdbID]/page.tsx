"use client";
import { useParams, useRouter } from "next/navigation";
import { SpinnerCircular } from "spinners-react";
import styles from "@/styles/MovieDetails.module.css";
import { useQuery } from "@tanstack/react-query";


interface MovieData {
  Title: string;
  Poster: string;
  Year: string;
  Genre: string;
  Director: string;
  Actors: string;
  imdbRating: string;
  Plot: string;
}

const MovieDetails = () => {

  const router = useRouter();
  const params = useParams();
  const { imdbID } = params;

  const getMovieData = async (): Promise<MovieData> => {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=aa721338&i=${imdbID}`
    );
    if (!response.ok) {
      throw new Error('Something went wrong. Please try again later.')
    }
    const data = await response.json()
    return data
  };

  const { isLoading, isSuccess, isError, error, data, refetch } = useQuery<MovieData>({
    queryKey: ['movieDetails', imdbID],
    queryFn: getMovieData,
    retry: false,
    enabled: !!imdbID,
  })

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

  const renderSuccessView = () => (
    <div className={styles.eachMovieDetailCard}>
      <img
        src={data?.Poster}
        alt={data?.Title}
        width={300}
        height={450}
        className={styles.eachMoviePoster}
      />
      <div className={styles.eachMovieDetailDetails}>
        <h1>{data?.Title}</h1>
        <p><b>Year:</b> {data?.Year}</p>
        <p><b>Genre:</b> {data?.Genre}</p>
        <p><b>Director:</b> {data?.Director}</p>
        <p><b>Actors:</b> {data?.Actors}</p>
        <p><b>IMDB Rating:</b> ⭐ {data?.imdbRating}</p>
        <p><b>Plot:</b> {data?.Plot}</p>
        <button className={styles.backButton} onClick={() => router.push("/")}>
          Back
        </button>
      </div>
    </div>
  );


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

  return (
    <div className={styles.eachMovieDetailContainer}>{renderResult()}</div>
  );
};

export default MovieDetails;
