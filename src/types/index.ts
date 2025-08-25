/**
 * @typedef {Object} Plant
 * @property {string} id
 * @property {string} name
 * @property {number} price
 * @property {string[]} categories
 * @property {boolean} available
 * @property {string} [imageUrl]
 * @property {string} type
 * @property {string} [description]
 * @property {number} stockQuantity
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} username
 * @property {string} password
 * @property {"admin" | "user"} role
 */

/**
 * @typedef {Object} AuthState
 * @property {User|null} user
 * @property {boolean} isAuthenticated
 */
