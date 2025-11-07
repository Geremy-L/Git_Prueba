# Código Completo - Plantilla "Santísima Trinidad Huancayo"

## Estructura de Archivos

```
src/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Historia.jsx
│   ├── Galeria.jsx
│   ├── Eventos.jsx
│   ├── Contacto.jsx
│   └── Footer.jsx
├── data/
│   └── mock.js
├── App.js
└── App.css
```

---

## 1. App.js (Archivo Principal)

```jsx
import React from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Historia from "./components/Historia";
import Galeria from "./components/Galeria";
import Eventos from "./components/Eventos";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Historia />
      <Galeria />
      <Eventos />
      <Contacto />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
```

---

## 2. Header.jsx (Navegación)

```jsx
import React, { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Historia', href: '#historia' },
    { name: 'Galería', href: '#galeria' },
    { name: 'Eventos', href: '#eventos' },
    { name: 'Contacto', href: '#contacto' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold text-green-800">
              Santísima Trinidad Huancayo
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-green-700 px-3 py-2 text-sm font-medium transition-colors duration-200"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Button */}
          <div className="hidden md:block">
            <Button 
              className="bg-green-700 hover:bg-green-800 text-white transition-colors duration-200"
              onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}
            >
              Contáctanos
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-green-700 p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-green-700 block px-3 py-2 text-base font-medium transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <Button 
                className="w-full bg-green-700 hover:bg-green-800 text-white mt-4 transition-colors duration-200"
                onClick={() => {
                  setIsMenuOpen(false);
                  document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Contáctanos
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
```

---

## 3. Hero.jsx (Sección Principal)

```jsx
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
```

---

## 4. Historia.jsx (Sección Historia)

```jsx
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
            referente en la danza tradicional del huaylarsh en Huancayo y más allá.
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
```

---

## 5. data/mock.js (Datos de Ejemplo)

```javascript
// Mock data for the Santísima Trinidad Huancayo dance group

export const galleryImages = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1585873587499-4c2b179c6c51',
    title: 'Presentación en Festival Regional',
    description: 'Nuestro elenco durante una presentación especial'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1508642207-7048c482ba7e',
    title: 'Danza Comunitaria',
    description: 'Conectando con la comunidad a través de la danza'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1700324781657-bb71b4534ad0',
    title: 'Presentación en Escenario',
    description: 'Performance profesional en teatro principal'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1714390429816-3dac932da307',
    title: 'Danza al Aire Libre',
    description: 'Celebración tradicional en espacios naturales'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1741272689174-f7f03b09a0ab',
    title: 'Arte en Movimiento',
    description: 'La elegancia de la danza tradicional'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1726355458237-c5917e352529',
    title: 'Tradición Viva',
    description: 'Preservando la cultura ancestral'
  }
];

export const upcomingEvents = [
  {
    id: 1,
    title: 'Festival de Danzas Tradicionales Huancayo 2025',
    date: '2025-09-15',
    time: '19:00',
    location: 'Teatro Municipal de Huancayo',
    description: 'Presentación especial con repertorio completo de huaylarsh tradicional y moderno.',
    type: 'festival',
    featured: true
  },
  {
    id: 2,
    title: 'Aniversario de la Ciudad',
    date: '2025-10-01',
    time: '16:00',
    location: 'Plaza Constitución, Huancayo',
    description: 'Celebración del aniversario de Huancayo con danzas folclóricas.',
    type: 'celebracion',
    featured: false
  },
  {
    id: 3,
    title: 'Encuentro Regional de Elencos',
    date: '2025-10-20',
    time: '18:30',
    location: 'Coliseo Municipal',
    description: 'Competencia amistosa entre elencos de danza de la región central.',
    type: 'competencia',
    featured: true
  },
  {
    id: 4,
    title: 'Presentación Navideña',
    date: '2025-12-15',
    time: '20:00',
    location: 'Centro Cultural',
    description: 'Espectáculo especial navideño con villancicos y danzas tradicionales.',
    type: 'espectaculo',
    featured: false
  }
];

export const contactInfo = {
  phone: '+51 964 123 456',
  email: 'santisimatrinidadhuancayo@gmail.com',
  address: 'Jr. Los Andes 234, Huancayo, Junín, Perú',
  social: {
    facebook: 'SantisimaTrinidadHuancayo',
    instagram: '@santisimatrinidad_huancayo',
    youtube: 'Santísima Trinidad Huancayo'
  }
};

export const achievements = [
  {
    year: '2019',
    title: 'Primer Premio Regional',
    description: 'Festival de Danzas Folclóricas de Junín'
  },
  {
    year: '2020',
    title: 'Reconocimiento Cultural',
    description: 'Municipalidad Provincial de Huancayo'
  },
  {
    year: '2022',
    title: 'Mejor Elenco del Año',
    description: 'Concurso Nacional de Danzas Tradicionales'
  },
  {
    year: '2023',
    title: 'Embajadores Culturales',
    description: 'Representantes oficiales de Huancayo en Lima'
  }
];
```

---

## 6. App.css (Estilos Personalizados)

```css
.App {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
  line-height: 1.6;
  color: #1f2937;
}

/* Custom animations */
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.8s ease-out;
}

/* Smooth scrolling behavior */
html {
  scroll-behavior: smooth;
}

/* Custom scrollbar for webkit browsers */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #16a34a;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #15803d;
}

/* Enhanced focus styles for accessibility */
.focus\:ring-green-500:focus {
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
}

/* Green bottle color palette */
:root {
  --bottle-green-50: #f0f9f4;
  --bottle-green-100: #dcf4e4;
  --bottle-green-200: #bbe8cc;
  --bottle-green-300: #8dd6aa;
  --bottle-green-400: #5cbf81;
  --bottle-green-500: #36a55f;
  --bottle-green-600: #2a8a4b;
  --bottle-green-700: #226f3d;
  --bottle-green-800: #1e5a34;
  --bottle-green-900: #1a4a2c;
}

/* Enhanced card hover effects */
.card-hover {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card-hover:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

/* Mobile responsiveness fixes */
@media (max-width: 640px) {
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
  
  .text-responsive {
    font-size: clamp(1.5rem, 4vw, 3rem);
  }
}
```

---

## Instalación y Uso

1. **Dependencias necesarias:**
```bash
npm install lucide-react sonner
```

2. **Shadcn/UI Components requeridos:**
- Button, Card, Dialog, Input, Textarea, Label, Badge

3. **Para personalizar:**
- Edita los datos en `mock.js`
- Cambia colores en `App.css`
- Modifica imágenes en cada componente
- Ajusta textos directamente en los componentes

¡Listo para editar! 🎭