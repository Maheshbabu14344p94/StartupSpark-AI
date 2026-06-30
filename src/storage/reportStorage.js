// src/storage/reportStorage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@startupspark_reports';

/**
 * Get all saved reports from AsyncStorage
 * @returns {Promise<Array>} List of reports, sorted by date (newest first)
 */
export const getReports = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    if (!jsonValue) return [];
    const reports = JSON.parse(jsonValue);
    
    // Sort reports by date descending
    return reports.sort((a, b) => new Date(b.date) - new Date(a.date));
  } catch (error) {
    console.error('Error fetching reports from AsyncStorage:', error);
    return [];
  }
};

/**
 * Save a new report to AsyncStorage
 * @param {Object} report The report object containing id, idea details, date, score, analysis
 * @returns {Promise<boolean>} Success status
 */
export const saveReport = async (report) => {
  try {
    const currentReports = await getReports();
    
    // Check if report already exists to prevent duplicates
    const exists = currentReports.some((r) => r.id === report.id);
    let updatedReports;
    
    if (exists) {
      // Update existing
      updatedReports = currentReports.map((r) => r.id === report.id ? report : r);
    } else {
      // Append new
      updatedReports = [report, ...currentReports];
    }
    
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReports));
    return true;
  } catch (error) {
    console.error('Error saving report to AsyncStorage:', error);
    return false;
  }
};

/**
 * Delete a report from AsyncStorage by ID
 * @param {string} id Unique report ID
 * @returns {Promise<boolean>} Success status
 */
export const deleteReport = async (id) => {
  try {
    const currentReports = await getReports();
    const updatedReports = currentReports.filter((r) => r.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReports));
    return true;
  } catch (error) {
    console.error('Error deleting report from AsyncStorage:', error);
    return false;
  }
};

/**
 * Clear all reports (optional utility)
 */
export const clearAllReports = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing reports from AsyncStorage:', error);
    return false;
  }
};
