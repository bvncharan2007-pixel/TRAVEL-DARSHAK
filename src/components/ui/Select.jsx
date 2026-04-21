
import React from 'react';

const Select = React.forwardRef(({ label, error, options, className = '', placeholder = 'Select an option', ...props }, ref) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
            )}
            <select
                ref={ref}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-white outline-none transition-all appearance-none cursor-pointer ${error ? 'border-red-500' : 'border-gray-300'
                    } ${className}`}
                {...props}
            >
                <option value="" disabled selected>{placeholder}</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
});

Select.displayName = 'Select';
export default Select;
