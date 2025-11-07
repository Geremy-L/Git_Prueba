import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { toast } from 'sonner';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Send } from 'lucide-react';
import { contactInfo } from '../data/mock';

const Contacto = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('¡Mensaje enviado correctamente! Te contactaremos pronto.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast.error('Error al enviar el mensaje. Inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Teléfono',
      value: contactInfo.phone,
      action: `tel:${contactInfo.phone}`,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      value: contactInfo.email,
      action: `mailto:${contactInfo.email}`,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Dirección',
      value: contactInfo.address,
      action: `https://maps.google.com/?q=${encodeURIComponent(contactInfo.address)}`,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  const socialLinks = [
    {
      platform: 'Facebook',
      icon: <Facebook className="w-5 h-5" />,
      handle: contactInfo.social.facebook,
      url: `https://facebook.com/${contactInfo.social.facebook}`,
      color: 'text-blue-600 hover:text-blue-700'
    },
    {
      platform: 'Instagram', 
      icon: <Instagram className="w-5 h-5" />,
      handle: contactInfo.social.instagram,
      url: `https://instagram.com/${contactInfo.social.instagram.replace('@', '')}`,
      color: 'text-pink-600 hover:text-pink-700'
    },
    {
      platform: 'YouTube',
      icon: <Youtube className="w-5 h-5" />,
      handle: contactInfo.social.youtube,
      url: `https://youtube.com/channel/${contactInfo.social.youtube}`,
      color: 'text-red-600 hover:text-red-700'
    }
  ];

  return (
    <section id="contacto" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Contáctanos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            ¿Tienes preguntas sobre nuestras presentaciones, quieres unirte al elenco 
            o contratar nuestros servicios? Estamos aquí para ayudarte.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-xl border-0 bg-white">
            <CardHeader>
              <h3 className="text-2xl font-bold text-gray-900">Envíanos un Mensaje</h3>
              <p className="text-gray-600">Completa el formulario y te responderemos a la brevedad</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-700 font-medium">Nombre Completo</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                      placeholder="Tu nombre completo"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-gray-700 font-medium">Teléfono</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                      placeholder="Tu número de teléfono"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700 font-medium">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                    placeholder="tu@email.com"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-gray-700 font-medium">Asunto</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                    placeholder="Asunto del mensaje"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-gray-700 font-medium">Mensaje</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500 resize-none"
                    placeholder="Escribe tu mensaje aquí..."
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg font-semibold transition-all duration-300 transform hover:scale-[1.02]" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Enviando...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <Send className="mr-2 w-5 h-5" />
                      Enviar Mensaje
                    </div>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div className="space-y-6">
              {contactMethods.map((method, index) => (
                <Card key={index} className="shadow-md hover:shadow-lg transition-shadow duration-300 border-0 bg-white">
                  <CardContent className="p-6">
                    <a 
                      href={method.action}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-4 group"
                    >
                      <div className={`p-3 rounded-full ${method.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                        <div className={method.color}>{method.icon}</div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                          {method.title}
                        </h4>
                        <p className="text-gray-600 group-hover:text-gray-800 transition-colors">
                          {method.value}
                        </p>
                      </div>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Social Media */}
            <Card className="shadow-lg border-0 bg-white">
              <CardHeader>
                <h3 className="text-xl font-bold text-gray-900">Síguenos en Redes Sociales</h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-300 ${social.color}`}
                    >
                      {social.icon}
                      <div>
                        <div className="font-medium">{social.platform}</div>
                        <div className="text-sm text-gray-500">{social.handle}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Hours & Additional Info */}
            <Card className="shadow-lg border-0 bg-green-50">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-green-800 mb-4">Información Adicional</h3>
                <div className="space-y-3 text-green-700">
                  <p><strong>Ensayos:</strong> Martes y Jueves, 7:00 PM - 9:00 PM</p>
                  <p><strong>Clases para principiantes:</strong> Sábados, 3:00 PM - 5:00 PM</p>
                  <p><strong>Audiciones:</strong> Primer sábado de cada mes</p>
                  <p><strong>Servicios:</strong> Presentaciones, clases, talleres culturales</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;