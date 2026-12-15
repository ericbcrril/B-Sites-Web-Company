/**
 * Centralized validation utilities for user data
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {object} {isValid: boolean, error: string|null}
 */
export const validateEmail = (email) => {
  if (!email || email.trim().length === 0) {
    return { isValid: false, error: "El email no puede estar vacío" };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return { isValid: false, error: "El formato del email no es válido" };
  }

  if (email.length > 254) {
    return { isValid: false, error: "El email es demasiado largo" };
  }

  return { isValid: true, error: null };
};

/**
 * Validate phone number
 * @param {string} phone - Phone to validate
 * @returns {object} {isValid: boolean, error: string|null}
 */
export const validatePhone = (phone) => {
  if (!phone || phone.trim().length === 0) {
    return { isValid: false, error: "El teléfono no puede estar vacío" };
  }

  // Remove common phone formatting characters
  const cleanedPhone = phone.trim().replace(/[\s\-\(\)\.]/g, "");

  // Check if it contains only digits
  if (!/^\d+$/.test(cleanedPhone)) {
    return { isValid: false, error: "El teléfono solo debe contener números" };
  }

  // Check length between 7 and 15 digits (international standard)
  if (cleanedPhone.length < 7 || cleanedPhone.length > 15) {
    return { isValid: false, error: "El teléfono debe tener entre 7 y 15 dígitos" };
  }

  return { isValid: true, error: null };
};

/**
 * Validate name fields (first/last name)
 * @param {string} name - Name to validate
 * @param {string} fieldName - Name of the field (for error message)
 * @returns {object} {isValid: boolean, error: string|null}
 */
export const validateName = (name, fieldName = "nombre") => {
  if (!name || name.trim().length === 0) {
    return { isValid: false, error: `El ${fieldName} no puede estar vacío` };
  }

  const trimmedName = name.trim();

  if (trimmedName.length < 2) {
    return { isValid: false, error: `El ${fieldName} debe tener al menos 2 caracteres` };
  }

  if (trimmedName.length > 50) {
    return { isValid: false, error: `El ${fieldName} no puede exceder 50 caracteres` };
  }

  // Allow letters, spaces, hyphens, and apostrophes
  if (!/^[a-záéíóúñA-ZÁÉÍÓÚÑ\s\-']+$/.test(trimmedName)) {
    return { isValid: false, error: `El ${fieldName} contiene caracteres no permitidos` };
  }

  return { isValid: true, error: null };
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} {isValid: boolean, error: string|null, requirements: object}
 */
export const validatePassword = (password) => {
  const requirements = {
    minLength: password && password.length >= 8,
    hasUppercase: password && /[A-Z]/.test(password),
    hasLowercase: password && /[a-z]/.test(password),
    hasNumber: password && /\d/.test(password),
    hasSpecialChar: password && /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
  };

  const allMet = Object.values(requirements).every((req) => req === true);

  if (!password || password.length === 0) {
    return {
      isValid: false,
      error: "La contraseña no puede estar vacía",
      requirements,
    };
  }

  if (!allMet) {
    const missing = [];
    if (!requirements.minLength) missing.push("8 caracteres");
    if (!requirements.hasUppercase) missing.push("una mayúscula");
    if (!requirements.hasLowercase) missing.push("una minúscula");
    if (!requirements.hasNumber) missing.push("un número");
    if (!requirements.hasSpecialChar) missing.push("un carácter especial");

    return {
      isValid: false,
      error: `La contraseña debe contener: ${missing.join(", ")}`,
      requirements,
    };
  }

  return { isValid: true, error: null, requirements };
};

/**
 * Validate username
 * @param {string} username - Username to validate
 * @returns {object} {isValid: boolean, error: string|null}
 */
export const validateUsername = (username) => {
  if (!username || username.trim().length === 0) {
    return { isValid: false, error: "El usuario no puede estar vacío" };
  }

  const trimmedUsername = username.trim();

  if (trimmedUsername.length < 3) {
    return { isValid: false, error: "El usuario debe tener al menos 3 caracteres" };
  }

  if (trimmedUsername.length > 20) {
    return { isValid: false, error: "El usuario no puede exceder 20 caracteres" };
  }

  // Allow alphanumeric and underscores
  if (!/^[a-zA-Z0-9_]+$/.test(trimmedUsername)) {
    return { isValid: false, error: "El usuario solo puede contener letras, números y guiones bajos" };
  }

  return { isValid: true, error: null };
};

/**
 * Sanitize string input
 * @param {string} input - Input to sanitize
 * @returns {string} Sanitized string
 */
export const sanitizeInput = (input) => {
  if (typeof input !== "string") return "";
  return input.trim();
};

/**
 * Sanitize email (lowercase, trim)
 * @param {string} email - Email to sanitize
 * @returns {string} Sanitized email
 */
export const sanitizeEmail = (email) => {
  if (typeof email !== "string") return "";
  return email.trim().toLowerCase();
};

/**
 * Check if any profile field changed
 * @param {object} original - Original user data
 * @param {object} updated - Updated user data
 * @returns {boolean} True if any field changed
 */
export const hasProfileChanged = (original, updated) => {
  return (
    sanitizeInput(updated.first_name) !== sanitizeInput(original.full_name?.first_name || "") ||
    sanitizeInput(updated.last_name) !== sanitizeInput(original.full_name?.last_name || "") ||
    sanitizeEmail(updated.email) !== sanitizeEmail(original.contact?.email || "") ||
    sanitizeInput(updated.phone) !== sanitizeInput(original.contact?.phone || "")
  );
};
