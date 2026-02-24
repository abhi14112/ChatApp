import { Loader2 } from 'lucide-react';

const variants = {
  primary:
    'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40',
  ghost:
    'bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40',
  danger:
    'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-lg shadow-red-500/25',
};

const Button = ({
  children,
  isLoading = false,
  disabled = false,
  variant = 'primary',
  className = '',
  ...props
}) => {
  return (
    <button
      disabled={disabled || isLoading}
      className={`
        w-full flex items-center justify-center gap-2
        rounded-xl px-4 py-2.5 text-sm font-semibold
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant] ?? variants.primary}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          <span>Please wait…</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
