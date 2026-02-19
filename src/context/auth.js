import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext({});

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  const navigation = useNavigation();

  useEffect(() => {
    async function loadStorage() {
      const storageToken = await AsyncStorage.getItem('@FinnToken');

      if (storageToken) {
        try {
          api.defaults.headers['Authorization'] = `Bearer ${storageToken}`;
          const response = await api.get('/me');
          setUser(response.data);
        } catch (err) {
          setUser(null);
        }
      }

      setLoading(false);
    }

    loadStorage();
  }, []);

  async function signUp(nome, email, password) {
    setLoadingAuth(true);
    try {
      await api.post('/users', {
        name: nome,
        email: email,
        password: password,
      });
      navigation.goBack();
    } catch (err) {
      console.log('ERRO AO CADASTRAR', err);
    }
    setLoadingAuth(false);
  }

  async function SignIn(email, password) {
    setLoadingAuth(true);
    try {
      const response = await api.post('/login', {
        email: email,
        password: password,
      });

      const { id, name, token } = response.data;

      await AsyncStorage.setItem('@FinnToken', token);

      api.defaults.headers['Authorization'] = `Bearer ${token}`;

      setUser({ id, name, email });
    } catch (err) {
      console.log('ERRO AO LOGAR', err);
    }
    setLoadingAuth(false);
  }

  async function signOut() {
    await AsyncStorage.clear()
    .then(()=> {
        setUser(null);
    })
  }

  return (
    <AuthContext.Provider
      value={{
        signed: !!user,
        user,
        signUp,
        SignIn,
        signOut,
        loadingAuth,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
