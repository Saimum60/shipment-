import React from 'react';
import { 
  FaFacebookF, 
  FaXTwitter, 
  FaInstagram, 
  FaYoutube, 
  FaLinkedinIn 
} from 'react-icons/fa6';

const Footer = ({ 
  brandName = "Peterdraw", 
  navLinks = [
    { label: "Privacy Policy", href: "#" },
    { label: "Term and conditions", href: "#" },
    { label: "Contact", href: "#" }
  ] 
}) => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { 
      name: "Facebook", 
      icon: <FaFacebookF className="text-xs" />, 
      href: "#", 
      className: "w-7 h-7 rounded-full border-[1.5px] border-gray-600 hover:border-black" 
    },
    { 
      name: "X (Twitter)", 
      icon: <FaXTwitter className="text-base" />, 
      href: "#", 
      className: "w-8 h-8 rounded-full" 
    },
    { 
      name: "Instagram", 
      icon: <FaInstagram className="text-base" />, 
      href: "#", 
      className: "w-8 h-8 rounded-full" 
    },
    { 
      name: "YouTube", 
      icon: <FaYoutube className="text-base" />, 
      href: "#", 
      className: "w-8 h-8 rounded-full" 
    },
    { 
      name: "LinkedIn", 
      icon: <FaLinkedinIn className="text-xs" />, 
      href: "#", 
      className: "w-6 h-6 rounded border-[1.5px] border-gray-600 hover:border-black" 
    },
  ];

  return (
    <footer className="w-full   bg-[#f1f1f1] px-6 py-4 md:px-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-sm text-gray-600 border-t border-gray-200">
      
      {/* Left Section: Copyright & Navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
        <span className="font-semibold text-gray-900">
          Copyright © {currentYear} {brandName}
        </span>

        <nav className="flex flex-wrap items-center gap-6">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="hover:text-gray-900 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Right Section: Social Media Icons */}
      <div className="flex items-center gap-4">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.href}
            aria-label={social.name}
            className={`flex items-center justify-center text-gray-600 hover:text-black transition-all ${social.className}`}
          >
            {social.icon}
          </a>
        ))}
      </div>

    </footer>
  );
};

export default Footer;