/**
 * Composable pour les données statiques de musique
 * Contient les genres et les auteurs
 */

export const genres = [
  { id: 1, name: 'Pop' },
  { id: 2, name: 'Rock' },
  { id: 3, name: 'Jazz' },
]

export const authors = [
  { id: 1, name: 'Elvis Presley' },
  { id: 2, name: 'Michael Jackson' },
  { id: 3, name: 'Freddie Mercury' },
  { id: 4, name: 'Whitney Houston' },
  { id: 5, name: 'Madonna' },
  { id: 6, name: 'Bob Marley' },
  { id: 7, name: 'Prince' },
  { id: 8, name: 'David Bowie' },
  { id: 9, name: 'Aretha Franklin' },
  { id: 10, name: 'John Lennon' },
  { id: 11, name: 'Major Lazer' },
  { id: 12, name: 'Imagine Dragons' },
  { id: 13, name: 'Maitre Gims' },
  { id: 14, name: 'Guy2Bezbar' },
]

/**
 * Composable pour accéder aux données de musique
 */
export function useMusicData() {
  /**
   * Récupère le nom d'un genre par son ID
   * @param {number} id - ID du genre
   * @returns {string} - Nom du genre ou 'Inconnu'
   */
  const getGenreName = (id) => {
    const genre = genres.find((g) => g.id === id)
    return genre ? genre.name : 'Inconnu'
  }

  /**
   * Récupère le nom d'un auteur par son ID
   * @param {number} id - ID de l'auteur
   * @returns {string} - Nom de l'auteur ou 'Inconnu'
   */
  const getAuthorName = (id) => {
    const author = authors.find((a) => a.id === id)
    return author ? author.name : 'Inconnu'
  }

  /**
   * Récupère tous les genres
   * @returns {Array} - Liste des genres
   */
  const getAllGenres = () => {
    return genres
  }

  /**
   * Récupère tous les auteurs
   * @returns {Array} - Liste des auteurs
   */
  const getAllAuthors = () => {
    return authors
  }

  return {
    // Données
    genres,
    authors,

    // Méthodes
    getGenreName,
    getAuthorName,
    getAllGenres,
    getAllAuthors,
  }
}
