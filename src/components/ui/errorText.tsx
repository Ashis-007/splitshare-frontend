import * as React from 'react';

import { cn } from '@/lib/utils';

function ErrorText({
  className,
  children,
  ...props
}: React.ComponentProps<'p'>) {
  return (
    <p className={cn('text-xs text-red-500', className)} {...props}>
      {children}
    </p>
  );
}

export { ErrorText };
