import crypto from 'crypto';

// Hum AES-256 algorithm use kar rahe hain (Symmetric Encryption)
const ALGORITHM = 'aes-256-cbc';

/**
 * Helper Function: Password ko 32-bytes ki key mein convert karta hai.
 * AES-256 ko laazmi 32-bytes ki key chahiye hoti hai.
 * Hum SHA-256 hash use karke kisi bhi lambay ya chotay password ko 32-bytes mein badal dete hain.
 */
const getKey = (password) => {
  return crypto.createHash('sha256').update(String(password)).digest();
};

/**
 * File Encrypt Karne Ka Function
 * @param {Buffer} buffer - File ka original raw data
 * @param {string} password - User ka custom password ya Master Key
 * @returns {Buffer} - Encrypted data jiske shuru mein IV attached hai
 */
export const encryptFile = (buffer, password) => {
  // 1. IV (Initialization Vector) generate karna (16 bytes)
  // Yeh har file ke liye ek unique random string banata hai taake pattern guess na ho sake.
  const iv = crypto.randomBytes(16);
  
  // 2. Password se 32-byte ki proper key banana
  const key = getKey(password);

  // 3. Cipher (Tala) banana
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);

  // 4. File data ko encrypt karna
  const encryptedData = Buffer.concat([cipher.update(buffer), cipher.final()]);

  // 5. IV ko encrypted data ke shuru mein attach karke return karna
  // (Decryption ke waqt humein yehi IV wapas chahiye hoga)
  return Buffer.concat([iv, encryptedData]);
};

/**
 * File Decrypt Karne Ka Function
 * @param {Buffer} encryptedBuffer - Encrypted file ka data
 * @param {string} password - Wahi password jo encrypt karte waqt diya tha
 * @returns {Buffer} - Original file ka data
 */
export const decryptFile = (encryptedBuffer, password) => {
  // 1. Shuru ke 16 bytes se IV wapas nikalna
  const iv = encryptedBuffer.slice(0, 16);
  
  // 2. Baqi ka sara data actual encrypted file hai
  const encryptedData = encryptedBuffer.slice(16);

  // 3. Password se wapas key banana
  const key = getKey(password);

  // 4. Decipher (Chabi) banana
  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);

  // 5. Data ko decrypt karna
  const decrypted = Buffer.concat([decipher.update(encryptedData), decipher.final()]);

  return decrypted;
};