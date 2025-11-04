import { Search, Bell } from 'lucide-react';

interface TopbarProps {
  title: string;
  breadcrumb?: string[];
}

export default function Topbar({ title, breadcrumb }: TopbarProps) {
  const currentTime = new Date().toLocaleTimeString('es-MX', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
      {/* Breadcrumb */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        {breadcrumb && (
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-0.5">
            {breadcrumb.map((item, index) => (
              <span key={index}>
                {index > 0 && <span className="mx-2">›</span>}
                {item}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Acciones */}
      <div className="flex items-center gap-4">
        {/* Búsqueda */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Buscar..."
            className="w-80 h-10 pl-10 pr-4 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Hora */}
        <div className="text-sm font-medium text-gray-600">
          {currentTime}
        </div>

        {/* Notificaciones */}
        <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
