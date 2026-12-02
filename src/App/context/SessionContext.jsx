
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { getClientById } from "../services/userService";

const SessionContext = createContext(null);

const SESSION_KEY = "@segunda-chance:clienteId";

export function SessionProvider({ children }) {
  const [client, setClientState] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Recupera a sessão ao abrir o aplicativo
  useEffect(() => {
    let isActive = true;

    async function restoreSession() {
      try {
        const savedId = await AsyncStorage.getItem(SESSION_KEY);

        if (savedId) {
          const clientData = await getClientById(Number(savedId));

          if (isActive) {
            setClientState(clientData);
          }
        }
      } catch (error) {
        console.error("Erro ao recuperar sessão:", error);
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    restoreSession();

    return () => {
      isActive = false;
    };
  }, []);

  // Salva o cliente após o login
  async function setClient(clientData) {
    setClientState(clientData);

    if (clientData?.clienteId) {
      await AsyncStorage.setItem(
        SESSION_KEY,
        String(clientData.clienteId)
      );
    } else {
      await AsyncStorage.removeItem(SESSION_KEY);
    }
  }

  // Encerra a sessão
  async function logout() {
    setClientState(null);

    await AsyncStorage.removeItem(SESSION_KEY);
  }

  return (
    <SessionContext.Provider
      value={{
        client,
        setClient,
        logout,
        isLoading,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);

  if (!context) {
    throw new Error("useSession deve ser usado dentro de SessionProvider.");
  }

  return context;
}
