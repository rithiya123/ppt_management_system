// src/services/auth.service.js
import axios from 'axios';
import CryptoJS from 'crypto-js';

// API Configuration
const API_URL = 'https://pptapi.vercel.app';
const LOGIN_ENDPOINT = '/api/admin/post/xc23/auth/login';

// Encryption keys
const ENCRYPTION_KEY = 'your-256-bit-secret-key-here-32chars';
const IV_KEY = '16-byte-iv-here!';

class AuthService {
  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });
  }

  encryptData(data) {
    try {
      const encrypted = CryptoJS.AES.encrypt(
        JSON.stringify(data),
        CryptoJS.enc.Utf8.parse(ENCRYPTION_KEY),
        {
          iv: CryptoJS.enc.Utf8.parse(IV_KEY),
          mode: CryptoJS.mode.CBC,
          padding: CryptoJS.pad.Pkcs7,
        }
      );
      return encrypted.toString();
    } catch (error) {
      return null;
    }
  }

  decryptData(encryptedData) {
    try {
      const decrypted = CryptoJS.AES.decrypt(
        encryptedData,
        CryptoJS.enc.Utf8.parse(ENCRYPTION_KEY),
        {
          iv: CryptoJS.enc.Utf8.parse(IV_KEY),
          mode: CryptoJS.mode.CBC,
          padding: CryptoJS.pad.Pkcs7,
        }
      );
      return JSON.parse(decrypted.toString(CryptoJS.enc.Utf8));
    } catch (error) {
      return null;
    }
  }

  setCookie(name, value, days = 1) {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
  }

  getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
  }

  deleteCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  }

  setSecureSession(key, data) {
    try {
      sessionStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      // Silent fail
    }
  }

  getSecureSession(key) {
    try {
      const data = sessionStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      return null;
    }
  }

  clearSecureSession(key) {
    sessionStorage.removeItem(key);
  }

  async login(email, password, rememberMe = false) {
    try {
      const response = await this.axiosInstance.post(LOGIN_ENDPOINT, {
        email: email,
        password: password,
      });

      if (response.data && response.data.success === true) {
        const userData = response.data.data;
        
        const tokenExpiry = rememberMe ? 7 : 1;
        this.setCookie('ppt_access_token', userData.access_token, tokenExpiry);
        
        const userInfo = {
          id: userData._id,
          email: userData.email,
          name: `${userData.firstname} ${userData.lastname}`,
          firstName: userData.firstname,
          lastName: userData.lastname,
          contact: userData.contact,
          organization: userData.organization,
          jobTitle: userData.job_title,
          role: userData.is_super_admin ? 'Super Admin' : 'Administrator',
          isSuperAdmin: userData.is_super_admin,
          isFirstLogin: userData.is_first_login,
          status: userData.status,
          accessToken: userData.access_token,
        };
        
        this.setSecureSession('ppt_user', userInfo);

        return {
          success: true,
          user: userInfo,
          message: 'Login successful',
          isFirstLogin: userData.is_first_login,
        };
      }

      return {
        success: false,
        message: response.data?.message || 'Invalid credentials',
      };
      
    } catch (error) {
      let errorMessage = 'Login failed. ';
      
      if (error.code === 'ERR_NETWORK') {
        errorMessage = 'Cannot connect to server. Please check your internet connection.';
      } else if (error.response?.status === 401) {
        errorMessage = 'Invalid email or password.';
      } else if (error.response?.status === 404) {
        errorMessage = 'API endpoint not found. Please contact administrator.';
      } else if (error.response?.status === 500) {
        errorMessage = 'Server error. Please try again later.';
      } else {
        errorMessage = error.response?.data?.message || error.message;
      }
      
      return {
        success: false,
        message: errorMessage,
      };
    }
  }

  async logout() {
    try {
      this.deleteCookie('ppt_access_token');
      this.clearSecureSession('ppt_user');
      localStorage.removeItem('ppt_remember_me');
    } catch (error) {
      // Silent fail
    }
  }

  isAuthenticated() {
    const token = this.getCookie('ppt_access_token');
    const userData = this.getSecureSession('ppt_user');
    return !!(token && userData);
  }

  getCurrentUser() {
    return this.getSecureSession('ppt_user');
  }

  getAccessToken() {
    return this.getCookie('ppt_access_token');
  }

  async verifySession() {
    const userData = this.getSecureSession('ppt_user');
    const token = this.getCookie('ppt_access_token');
    
    if (userData && token) {
      return { 
        success: true, 
        user: userData 
      };
    }
    
    return { 
      success: false, 
      message: 'No active session' 
    };
  }

  hasRole(role) {
    const user = this.getCurrentUser();
    if (!user) return false;
    if (Array.isArray(role)) {
      return role.includes(user.role);
    }
    return user.role === role;
  }
}

export default new AuthService();