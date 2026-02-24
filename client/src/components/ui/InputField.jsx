import { forwardRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const InputField = forwardRef(
  ({ label, error, icon: Icon, type = 'text', className = '', ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-white/80">{label}</label>
        )}
        <div className="relative flex items-center">
          {Icon && (
            <span className="absolute left-3 text-white/40 pointer-events-none">
              <Icon size={16} />
            </span>
          )}
          <input
            ref={ref}
            type={inputType}
            className={`
              w-full rounded-xl border px-4 py-2.5 text-sm text-white placeholder-white/30
              bg-white/10 backdrop-blur-sm
              border-white/20 hover:border-white/40
              focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30
              transition-all duration-200
              ${Icon ? 'pl-10' : ''}
              ${isPassword ? 'pr-10' : ''}
              ${error ? 'border-red-500/70 focus:border-red-400 focus:ring-red-500/30' : ''}
              ${className}
            `}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 text-white/40 hover:text-white/80 transition-colors"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          )}
        </div>
        {error && (
          <p className="text-xs text-red-400 mt-0.5">{error}</p>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';

export default InputField;
