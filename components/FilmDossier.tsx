import React from 'react';
import { PushPin } from './VisualElements';

const facts: Array<{ label: string; value: string }> = [
  { label: 'Año', value: '2026' },
  { label: 'Duración', value: 'Aprox. 60 min' },
  { label: 'Género', value: 'Cine negro valenciano, suspense, arte urbano, comedia dramática' },
  { label: 'Formato', value: 'Película de ficción / largometraje independiente' },
  { label: 'Rodaje', value: 'Valencia, España' },
  { label: 'Idioma', value: 'Español, con valenciano' },
  { label: 'Dirección', value: 'Camila Verdún Lomba' },
  { label: 'Guion y producción', value: 'Camila Verdún Lomba y Lautaro J. Sarni' },
  { label: 'Productora', value: 'Versa Producciones' },
];

const FilmDossier: React.FC = () => {
  return (
    <section id="ficha" className="relative" aria-labelledby="ficha-titulo">
      <div className="flex items-center mb-8">
        <h2
          id="ficha-titulo"
          className="text-3xl font-elite text-red-800 bg-[#f0f0f0] px-4 py-1 inline-block border-l-4 border-red-700 shadow-md"
        >
          EXPEDIENTE PÚBLICO
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <article className="relative bg-[#f0f0f0] p-1 shadow-lg">
          <PushPin color="red" />
          <div className="border-2 border-gray-300 p-6 md:p-8 bg-[url('https://www.transparenttextures.com/patterns/cardboard.png')]">
            <h3 className="font-elite text-2xl text-black uppercase tracking-tight border-b-2 border-black pb-2 mb-4">
              Sinopsis
            </h3>
            <p className="font-typewriter text-sm md:text-base text-gray-800 leading-relaxed">
              Una periodista obsesiva y un psicólogo paranoico intentan atrapar a un artista urbano que los acecha.
            </p>
            <p className="mt-4 font-typewriter text-sm text-gray-700 leading-relaxed italic">
              An obsessive journalist and a paranoid psychologist try to catch the street artist who is stalking them.
            </p>
            <p className="mt-4 font-typewriter text-sm text-gray-800 leading-relaxed">
              Tras años de silencio, la figura de un artista urbano furtivo vuelve a aparecer en Valencia.
              El <em>Fotógrapher</em> —también escrito El Fotographer— observa, fotografía y se adelanta siempre un paso.
            </p>
          </div>
        </article>

        <article className="relative bg-[#fcf5e5] p-1 shadow-lg">
          <PushPin color="silver" />
          <div className="border border-gray-300 p-6 md:p-8">
            <h3 className="font-elite text-2xl text-black uppercase tracking-tight border-b-2 border-black pb-2 mb-4">
              Ficha técnica
            </h3>
            <dl className="space-y-2 font-typewriter text-sm text-gray-800">
              {facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-1 sm:gap-3 border-b border-black/10 pb-2">
                  <dt className="font-bold uppercase tracking-wide text-xs text-gray-600">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      </div>

      <aside className="relative mt-8 bg-[#d3d3d3] p-6 md:p-8 shadow-2xl border border-gray-400">
        <PushPin color="yellow" className="top-2 left-8" />
        <h3 className="font-elite text-xl text-black uppercase mb-3">Nota de identificación</h3>
        <p className="font-typewriter text-sm md:text-base text-gray-800 leading-relaxed">
          <strong>El Fotógrapher</strong> (también referido como <strong>El Fotographer</strong>) es una película de
          ficción, largometraje independiente de cine negro valenciano, suspense, arte urbano y comedia dramática.
          Año 2026. Rodada en Valencia, España. Dirección: Camila Verdún Lomba. Guion y producción: Camila Verdún Lomba
          y Lautaro J. Sarni. Productora: Versa Producciones.
        </p>
        <p className="mt-3 font-typewriter text-sm text-gray-800 leading-relaxed">
          Esta página es el sitio oficial de la película. No es el perfil de un artista urbano real de Valencia ni
          otra obra cinematográfica con un título parecido.
        </p>
        <p className="mt-4 font-typewriter text-sm text-gray-800">
          <a
            href="https://www.versaproducciones.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-red-800 hover:text-red-800"
          >
            Versa Producciones
          </a>
          {' · '}
          <a
            href="https://www.instagram.com/el_fotographer/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-red-800 hover:text-red-800"
          >
            Instagram @el_fotographer
          </a>
          {' · '}
          <a
            href="https://camilaverdun.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-red-800 hover:text-red-800"
          >
            Camila Verdún Lomba
          </a>
        </p>
      </aside>
    </section>
  );
};

export default FilmDossier;
