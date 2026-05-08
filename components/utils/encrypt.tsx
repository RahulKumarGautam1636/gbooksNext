'use client';
import CryptoJS from 'crypto-js';

export default class SEnDc {
  // Helper to generate the exact 16-byte (128-bit) zero-padded key/IV used in your C# code
  private static getKeyAndIv(): CryptoJS.lib.WordArray {
    const passStr: string = "$%1250^";

    // Convert string to hex: "2425313235305e"
    let keyHex: string = CryptoJS.enc.Utf8.parse(passStr).toString(CryptoJS.enc.Hex);

    // Pad with trailing zeros to reach 32 hex characters (16 bytes)
    // This mimics the C# Array.Copy into a new 16-byte zeroed array
    keyHex = keyHex.padEnd(32, '0');

    return CryptoJS.enc.Hex.parse(keyHex);
  }

  static Encode(text: string): string {
    const keyIv = this.getKeyAndIv();

    const encrypted = CryptoJS.AES.encrypt(text, keyIv, {
      iv: keyIv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });

    // Convert to Base64
    const base64Str: string = encrypted.toString();

    // Replace all '+' with '%2B' to match C# logic
    return base64Str.split('+').join('%2B');
  }

  static Decode(text: string): string {
    // Reverse the '+' replacement
    text = text.split('%2B').join('+');

    const keyIv = this.getKeyAndIv();

    const decrypted = CryptoJS.AES.decrypt(text, keyIv, {
      iv: keyIv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });

    // Return readable UTF8 string
    return decrypted.toString(CryptoJS.enc.Utf8);
  }

  static Encrypt(textData: string): string {
    const keyIv = this.getKeyAndIv();

    const encrypted = CryptoJS.AES.encrypt(textData, keyIv, {
      iv: keyIv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });

    return encrypted.toString();
  }

  static DecryptData(encryptedText: string): string {
    const keyIv = this.getKeyAndIv();

    const decrypted = CryptoJS.AES.decrypt(encryptedText, keyIv, {
      iv: keyIv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });

    return decrypted.toString(CryptoJS.enc.Utf8);
  }
}