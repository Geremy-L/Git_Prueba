import React from 'react';
import { Heart, Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import { contactInfo } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Historia', href: '#historia' },
    { name: 'Galería', href: '#galeria' },
    { name: 'Eventos', href: '#eventos' },
    { name: 'Contacto', href: '#contacto' }
  ];

  const socialLinks = [
    {
      platform: 'Facebook',
      icon: <Facebook className="w-5 h-5" />,
      url: `https://facebook.com/${contactInfo.social.facebook}`,
      color: 'hover:text-blue-400'
    },
    {
      platform: 'Instagram',
      icon: <Instagram className="w-5 h-5" />,
      url: `https://instagram.com/${contactInfo.social.instagram.replace('@', '')}`,
      color: 'hover:text-pink-400'
    },
    {
      platform: 'YouTube',
      icon: <Youtube className="w-5 h-5" />,
      url: `https://youtube.com/channel/${contactInfo.social.youtube}`,
      color: 'hover:text-red-400'
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-green-800 to-green-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">
              Santísima Trinidad Huancayo
            </h3>
            <p className="text-green-100 mb-6 leading-relaxed max-w-md">
              Preservando la tradición del huaylarsh desde 2018. Dirigido por Maryori Fuentes 
              y su junta directiva, somos más que un elenco de danza, somos una familia 
              comprometida con la cultura peruana.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-green-700 p-3 rounded-full transition-all duration-300 transform hover:scale-110 ${social.color} hover:bg-green-600`}
                  aria-label={`Seguir en ${social.platform}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-green-100 hover:text-white transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-green-300 mt-0.5" />
                <div>
                  <p className="text-green-100">{contactInfo.phone}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-green-300 mt-0.5" />
                <div>
                  <p className="text-green-100 break-all">{contactInfo.email}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-green-300 mt-0.5" />
                <div>
                  <p className="text-green-100">{contactInfo.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-green-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-green-100 flex items-center justify-center md:justify-start">
                © {currentYear} Santísima Trinidad Huancayo. Hecho con 
                <Heart className="w-4 h-4 text-red-400 mx-1" />
                para la cultura peruana.
              </p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-green-200 text-sm">
                Preservando tradiciones desde 2018
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-green-600 hover:bg-green-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 z-40"
        aria-label="Volver arriba"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;