
import React, { useState, useMemo } from 'react';
import { Athlete, Schedule, Category } from '../types';
import { CATEGORIES } from '../constants';

interface AdminPageProps {
  athletes: Athlete[];
  schedules: Record<Category, Schedule>;
  updateSchedule: (category: Category, schedule: Schedule) => void;
}

type AdminView = 'schedules' | 'attendance';

const AdminPage: React.FC<AdminPageProps> = ({ athletes, schedules, updateSchedule }) => {
  const [view, setView] = useState<AdminView>('attendance');
  const [editableSchedules, setEditableSchedules] = useState(schedules);

  const athletesByCategory = useMemo(() => {
    return athletes.reduce((acc, athlete) => {
      if (!acc[athlete.category]) {
        acc[athlete.category] = [];
      }
      acc[athlete.category].push(athlete);
      return acc;
    }, {} as Record<Category, Athlete[]>);
  }, [athletes]);

  const handleScheduleChange = (category: Category, field: keyof Schedule, value: string) => {
    const newSchedules = { ...editableSchedules };
    newSchedules[category] = { ...newSchedules[category], [field]: value };
    setEditableSchedules(newSchedules);
  };
  
  const saveSchedule = (category: Category) => {
      updateSchedule(category, editableSchedules[category]);
      // simple feedback, in a real app would use toasts
      alert(`Horário para ${category} salvo!`);
  }

  const ScheduleManager: React.FC = () => (
    <div className="space-y-6">
       <h3 className="text-3xl font-bold text-blue-400 mb-4">Horários de Treino</h3>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map(({ name }) => (
          <div key={name} className="bg-gray-800 p-4 rounded-lg shadow-md border border-gray-700">
            <h4 className="text-xl font-semibold text-white mb-4">{name}</h4>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-400 block">Dia da Semana</label>
                <input
                  type="text"
                  value={editableSchedules[name]?.day || ''}
                  onChange={(e) => handleScheduleChange(name, 'day', e.target.value)}
                  className="w-full bg-gray-700 p-2 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-sm text-gray-400 block">Horário</label>
                <input
                  type="time"
                  value={editableSchedules[name]?.time || ''}
                  onChange={(e) => handleScheduleChange(name, 'time', e.target.value)}
                  className="w-full bg-gray-700 p-2 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <button onClick={() => saveSchedule(name)} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300">
                  Salvar
              </button>
            </div>
          </div>
        ))}
       </div>
    </div>
  );

  const AttendanceList: React.FC = () => (
    <div className="space-y-8">
      <h3 className="text-3xl font-bold text-blue-400 mb-4">Lista de Chamada</h3>
      {CATEGORIES.map(({ name }) => (
        <div key={name} className="bg-gray-800 p-4 md:p-6 rounded-lg shadow-lg border border-gray-700">
          <h4 className="text-2xl font-semibold mb-4 text-white flex justify-between items-center">
            <span>{name}</span>
            <span className="text-sm font-normal bg-blue-600 text-white rounded-full px-3 py-1">
                {athletesByCategory[name]?.length || 0} Atletas
            </span>
          </h4>
          {(athletesByCategory[name]?.length || 0) > 0 ? (
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-gray-600">
                            <th className="p-3">Nome do Atleta</th>
                            <th className="p-3 hidden md:table-cell">Data de Nasc.</th>
                            <th className="p-3 hidden sm:table-cell">WhatsApp</th>
                        </tr>
                    </thead>
                    <tbody>
                        {athletesByCategory[name].map((athlete, index) => (
                            <tr key={athlete.id} className={`border-b border-gray-700 ${index % 2 === 0 ? 'bg-gray-800' : 'bg-gray-700/50'}`}>
                                <td className="p-3 font-medium">{athlete.fullName}</td>
                                <td className="p-3 hidden md:table-cell">{new Date(athlete.birthDate).toLocaleDateString('pt-BR', {timeZone: 'UTC'})}</td>
                                <td className="p-3 hidden sm:table-cell">{athlete.whatsapp}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          ) : (
            <p className="text-gray-400 italic">Nenhum atleta inscrito nesta categoria.</p>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-4xl font-extrabold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">Painel de Administração</h2>
      <div className="flex justify-center mb-8 bg-gray-800 rounded-lg p-2 shadow-md max-w-sm mx-auto">
        <button
          onClick={() => setView('attendance')}
          className={`w-1/2 py-2 px-4 text-center font-semibold rounded-md transition-colors ${view === 'attendance' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-300 hover:bg-gray-700'}`}
        >
          Lista de Chamada
        </button>
        <button
          onClick={() => setView('schedules')}
          className={`w-1/2 py-2 px-4 text-center font-semibold rounded-md transition-colors ${view === 'schedules' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-300 hover:bg-gray-700'}`}
        >
          Horários
        </button>
      </div>
      <div>
        {view === 'attendance' ? <AttendanceList /> : <ScheduleManager />}
      </div>
    </div>
  );
};

export default AdminPage;
