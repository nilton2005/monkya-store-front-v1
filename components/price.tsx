import { cn } from 'utils/cn';

const Price = ({
  amount,
  originalAmount,
  className,
  currencyCode = 'PEN',
  currencyCodeClassName
}: {
  amount: string;
  originalAmount?: string;
  className?: string;
  currencyCode: string;
  currencyCodeClassName?: string;
} & React.ComponentProps<'p'>) => (
  <p suppressHydrationWarning={true} className={className}>
    {/* Locale fijo: con `undefined` el servidor (Vercel, en inglés) mostraba "PEN 25.00" en vez de "S/ 25.00" */}
    {originalAmount && parseFloat(originalAmount) > parseFloat(amount) ? (
      <span className="mr-2 text-current/70 line-through">
        {`${new Intl.NumberFormat('es-PE', {
          style: 'currency',
          currency: currencyCode,
          currencyDisplay: 'narrowSymbol'
        }).format(parseFloat(originalAmount))}`}
      </span>
    ) : null}
    {`${new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: currencyCode,
      currencyDisplay: 'narrowSymbol'
    }).format(parseFloat(amount))}`}
    <span className={cn('ml-1 inline', currencyCodeClassName)}>{`${currencyCode}`}</span>
  </p>
);

export default Price;
