
import React, { useState, useCallback } from 'react';
import { Athlete, Schedule, Category } from './types';
import { CATEGORIES } from './constants';
import HomePage from './components/HomePage';
import RegistrationForm from './components/RegistrationForm';
import AdminPage from './components/AdminPage';
import { LogoRGM } from './constants';

type Page = 'home' | 'register' | 'admin';

const App: React.FC = () => {
  const [page, setPage] = useState<Page>('home');
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [schedules, setSchedules] = useState<Record<Category, Schedule>>({
    'Sub-11': { day: 'Segunda', time: '18:00' },
    'Sub-13': { day: 'Terça', time: '18:00' },
    'Sub-15': { day: 'Quarta', time: '18:00' },
    'Sub-17': { day: 'Quinta', time: '18:00' },
    'Núcleo': { day: 'Sexta', time: '17:00' },
    'N/A': { day: '', time: '' },
  });

  const addAthlete = useCallback((athlete: Omit<Athlete, 'id'>) => {
    setAthletes(prevAthletes => [
      ...prevAthletes,
      { ...athlete, id: new Date().toISOString() }
    ]);
  }, []);

  const updateSchedule = useCallback((category: Category, newSchedule: Schedule) => {
    setSchedules(prevSchedules => ({
      ...prevSchedules,
      [category]: newSchedule
    }));
  }, []);

  const getCategoryFromBirthDate = (birthDate: string): Category => {
    if (!birthDate) return 'N/A';
    const year = new Date(birthDate).getFullYear();
    if (isNaN(year)) return 'N/A';

    for (const cat of CATEGORIES) {
      if (year >= cat.yearStart && year <= cat.yearEnd) {
        return cat.name;
      }
    }
    return 'N/A';
  };

  const renderPage = () => {
    switch (page) {
      case 'register':
        return <RegistrationForm addAthlete={addAthlete} getCategoryFromBirthDate={getCategoryFromBirthDate} />;
      case 'admin':
        return <AdminPage athletes={athletes} schedules={schedules} updateSchedule={updateSchedule} />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <header className="bg-gray-800 shadow-lg">
        <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => setPage('home')}>
            <LogoRGM className="h-12 w-12 mr-3" />
            <h1 className="text-xl md:text-2xl font-bold text-white">Projeto Rogi Mirim</h1>
          </div>
          <div className="flex space-x-2 md:space-x-4">
            <button onClick={() => setPage('home')} className={`px-3 py-2 text-sm md:text-base font-medium rounded-md transition-colors duration-300 ${page === 'home' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>Início</button>
            <button onClick={() => setPage('register')} className={`px-3 py-2 text-sm md:text-base font-medium rounded-md transition-colors duration-300 ${page === 'register' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>Inscrição</button>
            <button onClick={() => setPage('admin')} className={`px-3 py-2 text-sm md:text-base font-medium rounded-md transition-colors duration-300 ${page === 'admin' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>Admin</button>
          </div>
        </nav>
      </header>
      <main className="container mx-auto px-4 sm:px-6 py-8">
        {renderPage()}
      </main>
       <footer className="text-center py-4 mt-8 bg-gray-800 text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} Projeto Rogi Mirim. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default App;
