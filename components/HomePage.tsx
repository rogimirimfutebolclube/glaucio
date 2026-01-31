
import React from 'react';
import { LogoRGM } from '../constants';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-4">
      <div className="bg-gray-800 p-8 rounded-full shadow-2xl mb-8 border-4 border-blue-500">
          <LogoRGM className="h-48 w-48 md:h-64 md:w-64" />
      </div>
      <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300 mb-4">
        Bem-vindo ao Projeto Rogi Mirim
      </h1>
      <p className="text-lg md:text-xl text-gray-300 max-w-2xl">
        Formando campeões dentro e fora de campo. Inscreva-se agora e faça parte da nossa equipe!
      </p>
    </div>
  );
};

export default HomePage;
