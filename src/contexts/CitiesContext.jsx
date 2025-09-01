import { useEffect, useState, createContext } from 'react';

const CitiesContext = createContext();

const BASE_URL = 'http://localhost:9000/';

function CitiesProvider({ children }) {
  const [cities, setCities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentCity, setCurrentCity] = useState({});

  useEffect(function () {
    async function fetchCities() {
      try {
        setIsLoading(true);
        const res = await fetch(`${BASE_URL}cities`);
        const data = await res.json();
        setCities(data);
      } catch {
        alert('There was an error fetching data');
      } finally {
        setIsLoading(false);
      }
    }
    fetchCities();
  }, []);

  async function getCity(id) {
    try {
      setIsLoading(true);
      const res = await fetch(`${BASE_URL}cities/${id}`);
      const data = await res.json();
      console.log(data);
      setCurrentCity(data);
    } catch {
      alert('There was an error fetching data');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <CitiesContext value={{ cities, isLoading, currentCity, getCity }}>
        {children}
      </CitiesContext>
    </div>
  );
}

export { CitiesProvider, CitiesContext };
