/**
 * Service de validation des formulaires
 * Contient les règles de validation pour email, mot de passe, etc.
 */

class ValidationService {
  /**
   * Valide le format d'un email
   * - Minimum 3 caractères avant le @
   * - Domaine valide avec extension
   * @param {string} email - Email à valider
   * @returns {boolean} - true si valide, false sinon
   */
  static isValidEmail(email) {
    const regex = /^[a-zA-Z0-9._%+-]{3,}@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return regex.test(email)
  }

  /**
   * Valide le format d'un mot de passe
   * Règles:
   * - Minimum 12 caractères
   * - Au moins une minuscule
   * - Au moins une majuscule
   * - Au moins un chiffre
   * - Au moins un caractère spécial (@$!%*?&)
   * @param {string} password - Mot de passe à valider
   * @returns {boolean} - true si valide, false sinon
   */
  static isValidPassword(password) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/
    return regex.test(password)
  }

  /**
   * Valide le format d'un nom
   * - Uniquement des lettres (a-z, A-Z)
   * - Entre 3 et 70 caractères
   * @param {string} name - Nom à valider
   * @returns {boolean} - true si valide, false sinon
   */
  static isValidName(name) {
    const regex = /^[a-zA-Z]{3,70}$/
    return regex.test(name)
  }

  /**
   * Retourne un message d'erreur pour un email invalide
   * @returns {string} - Message d'erreur
   */
  static getEmailErrorMessage() {
    return 'Email invalide. Minimum 3 caractères avant le @'
  }

  /**
   * Retourne un message d'erreur pour un mot de passe invalide
   * @returns {string} - Message d'erreur
   */
  static getPasswordErrorMessage() {
    return 'Le mot de passe doit contenir minimum 12 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial (@$!%*?&)'
  }

  /**
   * Retourne un message d'erreur pour un nom invalide
   * @returns {string} - Message d'erreur
   */
  static getNameErrorMessage() {
    return 'Le nom doit contenir uniquement des lettres (3-70 caractères)'
  }

  /**
   * Vérifie que deux mots de passe correspondent
   * @param {string} password - Premier mot de passe
   * @param {string} confirmPassword - Mot de passe de confirmation
   * @returns {boolean} - true si identiques, false sinon
   */
  static passwordsMatch(password, confirmPassword) {
    return password === confirmPassword
  }

  /**
   * Vérifie qu'un champ n'est pas vide
   * @param {string} value - Valeur à vérifier
   * @returns {boolean} - true si non vide, false sinon
   */
  static isNotEmpty(value) {
    return value !== null && value !== undefined && value.trim() !== ''
  }

  /**
   * Récupère un cookie par son nom
   * @param {string} name - Nom du cookie
   * @returns {string|null} - Valeur du cookie ou null si non trouvé
   */
  static getToken(name) {
    const value = `; ${document.cookie}`
    const parts = value.split(`; ${name}=`)
    if (parts.length === 2) return parts.pop().split(';').shift()
    return null
  }
}

export default ValidationService
