
import React, { useState, useEffect } from 'react';
import { Athlete, Guardian, Category } from '../types';

interface RegistrationFormProps {
  addAthlete: (athlete: Omit<Athlete, 'id'>) => void;
  getCategoryFromBirthDate: (birthDate: string) => Category;
}

const initialFormData: Omit<Athlete, 'id' | 'category'> & { guardian: Guardian } = {
  fullName: '',
  birthDate: '',
  address: '',
  whatsapp: '',
  instagram: '',
  school: '',
  grade: '',
  schoolHours: '',
  guardian: {
    fullName: '',
    rg: '',
    cpf: '',
    address: '',
    whatsapp: '',
  },
};

const RegistrationForm: React.FC<RegistrationFormProps> = ({ addAthlete, getCategoryFromBirthDate }) => {
  const [formData, setFormData] = useState(initialFormData);
  const [category, setCategory] = useState<Category>('N/A');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (formData.birthDate) {
      const newCategory = getCategoryFromBirthDate(formData.birthDate);
      setCategory(newCategory);
    }
  }, [formData.birthDate, getCategoryFromBirthDate]);
  
  const handleAthleteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGuardianChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      guardian: {
        ...prev.guardian,
        [name]: value,
      },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (category === 'N/A') {
        alert('Por favor, insira uma data de nascimento válida para determinar a categoria.');
        return;
    }
    const newAthlete: Omit<Athlete, 'id'> = {
        ...formData,
        category: category,
    };
    addAthlete(newAthlete);
    setIsSubmitted(true);
    setFormData(initialFormData);
    setCategory('N/A');
    setTimeout(() => setIsSubmitted(false), 5000); // Hide message after 5 seconds
  };
  
  const FormSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-gray-800 p-6 rounded-lg shadow-inner">
      <h3 className="text-2xl font-bold text-blue-400 border-b-2 border-blue-500 pb-2 mb-6">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
        {children}
      </div>
    </div>
  );
  
  const InputField: React.FC<{ name: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string; required?: boolean; className?: string }> = 
  ({ name, label, value, onChange, type = 'text', required = true, className = '' }) => (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={name} className="mb-1 text-sm font-medium text-gray-300">{label}</label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="bg-gray-700 border border-gray-600 text-white rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
      />
    </div>
  );

  if (isSubmitted) {
    return (
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg text-center max-w-2xl mx-auto border border-green-500">
        <h2 className="text-3xl font-bold text-green-400 mb-4">Inscrição Realizada com Sucesso!</h2>
        <p className="text-lg text-gray-300">Obrigado por se inscrever. O nome do atleta já está na lista de chamada da sua categoria.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl font-extrabold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">Formulário de Inscrição</h2>
      <form onSubmit={handleSubmit} className="space-y-8">
        <FormSection title="Dados do Atleta">
          <InputField name="fullName" label="Nome Completo do Atleta" value={formData.fullName} onChange={handleAthleteChange} className="md:col-span-2" />
          <InputField name="birthDate" label="Data de Nascimento" value={formData.birthDate} onChange={handleAthleteChange} type="date" />
          <div className="flex flex-col">
            <label className="mb-1 text-sm font-medium text-gray-300">Categoria</label>
            <div className="bg-gray-700 border border-gray-600 text-white rounded-md p-2 h-10 flex items-center font-bold">
              {category}
            </div>
          </div>
          <InputField name="address" label="Endereço Completo" value={formData.address} onChange={handleAthleteChange} className="md:col-span-2" />
          <InputField name="whatsapp" label="Nº de WhatsApp" value={formData.whatsapp} onChange={handleAthleteChange} type="tel" />
          <InputField name="instagram" label="Instagram" value={formData.instagram} onChange={handleAthleteChange} required={false} />
          <InputField name="school" label="Escola que Estuda" value={formData.school} onChange={handleAthleteChange} />
          <InputField name="grade" label="Série" value={formData.grade} onChange={handleAthleteChange} />
          <InputField name="schoolHours" label="Horário das Aulas" value={formData.schoolHours} onChange={handleAthleteChange} className="md:col-span-2" />
        </FormSection>

        <FormSection title="Dados do Responsável">
          <InputField name="fullName" label="Nome Completo do Responsável" value={formData.guardian.fullName} onChange={handleGuardianChange} className="md:col-span-2" />
          <InputField name="rg" label="RG" value={formData.guardian.rg} onChange={handleGuardianChange} />
          <InputField name="cpf" label="CPF" value={formData.guardian.cpf} onChange={handleGuardianChange} />
          <InputField name="address" label="Endereço Completo" value={formData.guardian.address} onChange={handleGuardianChange} className="md:col-span-2" />
          <InputField name="whatsapp" label="Nº de WhatsApp" value={formData.guardian.whatsapp} onChange={handleGuardianChange} type="tel" />
        </FormSection>
        
        <div className="text-center pt-4">
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105 shadow-lg">
            Finalizar Inscrição
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;
