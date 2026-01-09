import { Button } from './ui/button';

const PageHeader = ({ title, description, actionLabel, onAction }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">{title}</h1>
        {description && (
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        )}
      </div>
      {actionLabel && onAction && (
        <Button onClick={onAction} className="w-full sm:w-auto">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default PageHeader;








