import { createContext, useContext } from 'react';
import { cn } from '@/lib/utils';

const SurfaceContext = createContext({ variant: undefined });

const variantStyles = {
  default: 'surface surface--default',
  secondary: 'surface surface--secondary',
  tertiary: 'surface surface--tertiary',
  transparent: 'surface surface--transparent',
};

export function Surface({ variant = 'default', className, children, ...props }) {
  return (
    <SurfaceContext.Provider value={{ variant }}>
      <div className={cn(variantStyles[variant], className)} {...props}>
        {children}
      </div>
    </SurfaceContext.Provider>
  );
}

export function useSurface() {
  return useContext(SurfaceContext);
}

export { SurfaceContext };
