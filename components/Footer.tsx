import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="glass-panel mt-20 py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-400 text-sm">
          تم التطوير بواسطة <span className="text-amber-500 font-bold text-lg mx-1">أمير لماي</span>
        </p>
        <p className="text-gray-500 text-xs mt-2 dir-ltr">
          &copy; {new Date().getFullYear()} مطبخ أمير. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
};

export default Footer;