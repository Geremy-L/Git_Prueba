import React from 'react';
import { Card, CardContent } from './ui/card';
import { Users, Award, Heart, Star } from 'lucide-react';

const Historia = () => {
  const milestones = [
    {
      year: '2018',
      title: 'Fundación del Elenco',
      description: 'Nace Santísima Trinidad Huancayo con la visión de preservar la danza tradicional del huaylarsh.',
      icon: <Heart className="w-6 h-6" />
    },
    {
      year: '2019',
      title: 'Primeras Presentaciones',
      description: 'Debut oficial en festivales locales, mostrando la pasión y dedicación del grupo.',
      icon: <Star className="w-6 h-6" />
    },
    {
      year: '2020-2021',
      title: 'Crecimiento y Adaptación',
      description: 'A pesar de los desafíos, el grupo continuó creciendo y adaptándose, fortaleciendo la unión.',
      icon: <Users className="w-6 h-6" />
    },
    {
      year: '2022-2025',
      title: 'Reconocimiento Regional',
      description: 'Consolidación como uno de los elencos más reconocidos de la región, con múltiples premios.',
      icon: <Award className="w-6 h-6" />
    }
  ];

  return (
    <section id="historia" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nuestra Historia
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Un recorrido de superación, pasión y dedicación que nos ha llevado a ser 
            referente en la danza tradicional del huaylarsh en Lima y más allá.
          </p>
        </div>

        {/* Leadership Section */}
        <div className="mb-20">
          <Card className="bg-white shadow-xl border-0 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="text-3xl font-bold text-green-800 mb-4">
                    Liderazgo y Visión
                  </h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Bajo la dirección de <span className="font-semibold text-green-700">Maryori Fuentes</span> y su dedicada junta directiva, 
                    nuestro elenco ha sido un ejemplo de superación constante, llevando la tradición 
                    del huaylarsh a nuevas generaciones con pasión y profesionalismo.
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Maryori Fuentes</div>
                      <div className="text-sm text-gray-500">Directora General</div>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1662392228425-92ba6109dc8f" 
                    alt="Danza tradicional" 
                    className="w-full h-full object-cover min-h-[400px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-900/20 to-transparent"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-green-200 hidden md:block"></div>
          
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-green-600">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                          <div className="text-green-600">{milestone.icon}</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-800">{milestone.year}</div>
                          <div className="text-lg font-semibold text-gray-900">{milestone.title}</div>
                        </div>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                    </CardContent>
                  </Card>
                </div>
                
                {/* Timeline dot */}
                <div className="hidden md:flex w-2/12 justify-center">
                  <div className="w-6 h-6 bg-green-600 rounded-full border-4 border-white shadow-lg"></div>
                </div>
                
                <div className="w-full md:w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Nuestros Valores</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <Heart className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Pasión</h4>
              <p className="text-gray-600">Amor genuino por la danza tradicional y la cultura peruana</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Unión</h4>
              <p className="text-gray-600">Trabajo en equipo y hermandad que nos fortalece cada día</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Excelencia</h4>
              <p className="text-gray-600">Búsqueda constante de la perfección en cada presentación</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Historia;