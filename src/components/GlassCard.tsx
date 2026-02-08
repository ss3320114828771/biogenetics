import React from 'react';

interface GlassCardProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  imagePath?: string;
  className?: string;
  accentColor?: 'cyan' | 'purple' | 'green' | 'blue';
}

export default function GlassCard({ 
  title, 
  description, 
  children, 
  imagePath, 
  className = "", 
  accentColor = 'cyan' 
}: GlassCardProps) {
  
  // Dynamic border mapping for the "Poly-featured" look
  const accentMap = {
    cyan: "hover:border-cyan-500/50",
    purple: "hover:border-purple-500/50",
    green: "hover:border-green-500/50",
    blue: "hover:border-blue-500/50"
  };

  return (
    <div className={`glass group p-6 rounded-[2rem] transition-all duration-500 hover:-translate-y-2 border-t border-l border-white/10 shadow-xl ${accentMap[accentColor]} ${className}`}>
      
      {/* Image Container - Using your requested file naming convention */}
      {imagePath && (
        <div className="relative h-44 w-full mb-6 rounded-2xl overflow-hidden bg-black/40 border border-white/5">
          <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-600 italic">
            [Image: {imagePath}]
          </div>
          {/* In a real environment, use <Image src={imagePath} fill className="object-cover" alt={title} /> */}
        </div>
      )}

      {/* Content */}
      <div className="space-y-3">
        {title && (
          <h3 className={`text-xl font-bold transition-colors duration-300 
            ${accentColor === 'cyan' ? 'group-hover:text-cyan-400' : ''}
            ${accentColor === 'purple' ? 'group-hover:text-purple-400' : ''}
            ${accentColor === 'green' ? 'group-hover:text-green-400' : ''}
            ${accentColor === 'blue' ? 'group-hover:text-blue-400' : ''}
          `}>
            {title}
          </h3>
        )}
        
        {description && (
          <p className="text-sm text-gray-400 leading-relaxed">
            {description}
          </p>
        )}

        {/* Slot for additional custom content */}
        {children && <div className="mt-4">{children}</div>}
      </div>

      {/* Subtle Bottom Glow Overlay */}
      <div className="absolute -bottom-1 -right-1 w-20 h-20 bg-white/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );
}