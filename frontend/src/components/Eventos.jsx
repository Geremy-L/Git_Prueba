import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, Clock, MapPin, Star, Users, Trophy, Music } from 'lucide-react';
import { upcomingEvents } from '../data/mock';

const Eventos = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const getEventIcon = (type) => {
    switch (type) {
      case 'festival': return <Music className="w-5 h-5" />;
      case 'competencia': return <Trophy className="w-5 h-5" />;
      case 'celebracion': return <Star className="w-5 h-5" />;
      default: return <Users className="w-5 h-5" />;
    }
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'festival': return 'bg-purple-100 text-purple-800';
      case 'competencia': return 'bg-orange-100 text-orange-800';
      case 'celebracion': return 'bg-green-100 text-green-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section id="eventos" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Próximos Eventos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            No te pierdas nuestras próximas presentaciones y eventos especiales. 
            Únete a nosotros para celebrar la cultura y tradición del huaylarsh.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {upcomingEvents.map((event) => (
            <Card 
              key={event.id} 
              className={`group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 bg-white border-0 ${
                event.featured ? 'ring-2 ring-green-500 shadow-lg' : 'shadow-md'
              }`}
              onClick={() => setSelectedEvent(event.id === selectedEvent ? null : event.id)}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${getEventTypeColor(event.type)}`}>
                      {getEventIcon(event.type)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                        {event.title}
                      </h3>
                      <Badge 
                        variant="secondary" 
                        className={`mt-1 ${getEventTypeColor(event.type)} capitalize`}
                      >
                        {event.type}
                      </Badge>
                    </div>
                  </div>
                  {event.featured && (
                    <Star className="w-6 h-6 text-yellow-500 fill-current" />
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Date and Time */}
                <div className="flex items-center space-x-6 text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium">{formatDate(event.date)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium">{event.time}</span>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center space-x-2 text-gray-600">
                  <MapPin className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium">{event.location}</span>
                </div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">{event.description}</p>

                {/* Expanded Content */}
                {selectedEvent === event.id && (
                  <div className="mt-6 p-4 bg-green-50 rounded-lg border-l-4 border-l-green-500 animate-fade-in">
                    <h4 className="font-semibold text-green-800 mb-2">Detalles del Evento</h4>
                    <div className="space-y-2 text-sm text-green-700">
                      <p>• Duración aproximada: 2 horas</p>
                      <p>• Entrada libre para niños menores de 10 años</p>
                      <p>• Se recomienda llegar 30 minutos antes</p>
                      <p>• Contacto para reservas: +51 942 024 554</p>
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <div className="pt-4">
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700 text-white transition-all duration-300 transform hover:scale-[1.02]"
                    onClick={(e) => {
                      e.stopPropagation();
                      document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Reservar Lugar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Event Calendar Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Calendario de Actividades
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">SEP</div>
              <div className="text-sm text-gray-600">Festival Regional</div>
              <div className="text-lg font-semibold text-gray-900">15</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">OCT</div>
              <div className="text-sm text-gray-600">Aniversario de la Institucion</div>
              <div className="text-lg font-semibold text-gray-900">01</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">OCT</div>
              <div className="text-sm text-gray-600">Encuentro Regional</div>
              <div className="text-lg font-semibold text-gray-900">20</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">DIC</div>
              <div className="text-sm text-gray-600">Navideña</div>
              <div className="text-lg font-semibold text-gray-900">15</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-green-600 to-green-700 text-white border-0 shadow-xl">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold mb-4">
                ¿Quieres que nos presentemos en tu evento?
              </h3>
              <p className="text-xl mb-6 text-green-100">
                Contratación disponible para bodas, fiestas patronales, 
                eventos corporativos y celebraciones especiales.
              </p>
              <Button 
                size="lg" 
                variant="secondary" 
                className="bg-white text-green-700 hover:bg-gray-100 px-8 py-3 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
                onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}
              >
                Solicitar Cotización
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Eventos;