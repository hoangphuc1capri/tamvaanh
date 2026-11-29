import React from 'react';
import { weddingData } from '../data/weddingInfo';

export const DressCodeSection: React.FC = () => {
  const { dressCode } = weddingData;

  return (
    <section className="py-10 px-6 bg-[#FAF6F2] text-center">
      <h2 className="font-cursive text-5xl text-[#7B111E] mb-5">{dressCode.title}</h2>
      <div className="flex items-center justify-center -space-x-2">
        {dressCode.palette.map((c) => (
          <div
            key={c.name}
            title={c.name}
            className={`w-12 h-12 rounded-full shadow-md ${
              c.border ? 'border border-[#E6DCD8]' : ''
            }`}
            style={{ backgroundColor: c.hex }}
          />
        ))}
      </div>
    </section>
  );
};
