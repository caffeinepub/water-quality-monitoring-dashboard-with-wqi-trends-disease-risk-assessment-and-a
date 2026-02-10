import { Card, CardContent } from '@/components/ui/card';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  showImage?: boolean;
}

export function EmptyState({ title, description, action, showImage = true }: EmptyStateProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-12 text-center">
        {showImage && (
          <img
            src="/assets/generated/empty-measurements.dim_900x600.png"
            alt="No data"
            className="w-64 h-auto mb-6 opacity-60"
          />
        )}
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground mb-4 max-w-md">{description}</p>
        {action}
      </CardContent>
    </Card>
  );
}
