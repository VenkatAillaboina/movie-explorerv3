import Link from "next/link";
import styles from "@/styles/MoviesCard.module.css";

interface MovieDetails {
  Poster: string;
  Title: string;
  imdbID: string;
}

interface MoviesCardProps {
  eachMovieDetails: MovieDetails;
}

const MoviesCard: React.FC<MoviesCardProps> = ({ eachMovieDetails }) => {
  const { Poster, Title, imdbID } = eachMovieDetails;
  return (
    <li className={styles.eachMovieContainer}>
      <Link href={`/movie/${imdbID}`}>
        <img alt={Title} src={Poster} className={styles.eachMoviePoster} />
      </Link>
      <p className={styles.eachMovieTitle}>{Title}</p>
    </li>
  );
};

export default MoviesCard;