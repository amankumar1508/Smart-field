import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';

export const SurveyContext = createContext();

export const SurveyProvider = ({ children }) => {
  const initialDraft = {
    id: '',
    siteName: '',
    clientName: '',
    description: '',
    priority: 'Medium',
    date: new Date().toISOString().split('T')[0],
    photoUri: null,
    location: null,
    contact: null,
    notes: '',
  };

  const [currentDraft, setCurrentDraft] = useState(initialDraft);
  const [surveyHistory, setSurveyHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const stored = await AsyncStorage.getItem('@survey_history');
      if (stored) {
        setSurveyHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load history', e);
    }
  };

  const saveHistory = async (newHistory) => {
    try {
      await AsyncStorage.setItem('@survey_history', JSON.stringify(newHistory));
      setSurveyHistory(newHistory);
    } catch (e) {
      console.error('Failed to save history', e);
    }
  };

  const updateDraft = (key, value) => {
    setCurrentDraft((prev) => ({ ...prev, [key]: value }));
  };

  const clearDraft = () => {
    setCurrentDraft(initialDraft);
  };

  const submitSurvey = () => {
    const newSurvey = { ...currentDraft, id: uuidv4(), timestamp: Date.now() };
    const updatedHistory = [newSurvey, ...surveyHistory];
    saveHistory(updatedHistory);
    clearDraft();
  };

  const deleteSurvey = (id) => {
    const updatedHistory = surveyHistory.filter((s) => s.id !== id);
    saveHistory(updatedHistory);
  };

  return (
    <SurveyContext.Provider
      value={{
        currentDraft,
        updateDraft,
        clearDraft,
        submitSurvey,
        surveyHistory,
        deleteSurvey,
      }}
    >
      {children}
    </SurveyContext.Provider>
  );
};
