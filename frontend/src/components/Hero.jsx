import React from 'react';
import { Button } from './ui/button';
import { Play, Calendar } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1568805647632-69f6deec1547" 
          alt="Danza tradicional peruana"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-green-800/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          Santísima Trinidad
          <span className="block text-4xl md:text-6xl text-green-200">Huancayo</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-2xl mx-auto leading-relaxed">
          Preservando la tradición del huaylarsh desde 2018, bajo la dirección de Maryori Fuentes y su junta directiva
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            onClick={() => document.getElementById('historia').scrollIntoView({ behavior: 'smooth' })}
          >
            <Play className="mr-2" size={20} />
            Conoce Nuestra Historia
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 hover:bg-white/20 text-white border-white hover:border-green-200 px-8 py-3 text-lg font-semibold transition-all duration-300 backdrop-blur-sm"
            onClick={() => document.getElementById('eventos').scrollIntoView({ behavior: 'smooth' })}
          >
            <Calendar className="mr-2" size={20} />
            Próximos Eventos
          </Button>
        </div>

        {/* Floating Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-green-200">7+</div>
            <div className="text-sm md:text-base text-gray-300">Años de Tradición</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-green-200">50+</div>
            <div className="text-sm md:text-base text-gray-300">Presentaciones</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-green-200">30+</div>
            <div className="text-sm md:text-base text-gray-300">Miembros Activos</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;