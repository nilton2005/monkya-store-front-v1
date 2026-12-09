import { cn } from 'utils/cn';

const Price = ({
  amount,
  className,
  currencyCode = 'PEN',
  currencyCodeClassName
}: {
  amount: string;
  className?: string;
  currencyCode: string;
  currencyCodeClassName?: string;
} & React.ComponentProps<'p'>) => (
  <p suppressHydrationWarning={true} className={className}>
    {/* Locale fijo: con `undefined` el servidor (Vercel, en inglés) mostraba "PEN 25.00" en vez de "S/ 25.00" */}
    {`${new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: currencyCode,
      currencyDisplay: 'narrowSymbol'
    }).format(parseFloat(amount))}`}
    <span className={cn('ml-1 inline', currencyCodeClassName)}>{`${currencyCode}`}</span>
  </p>
);

export default Price;
