
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-4xl mx-auto text-center py-6 mt-12">
      <p className="text-sm text-slate-500">
        &copy; {new Date().getFullYear()} Buscador de Empresas PRO. Todos os direitos reservados.
      </p>
    </footer>
  );
};
