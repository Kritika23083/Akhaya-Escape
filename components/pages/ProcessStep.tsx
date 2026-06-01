interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
}

export function ProcessStep({ number, title, description }: ProcessStepProps) {
  return (
    <div className="flex gap-6 items-start">
      <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif text-xl font-medium">
        {number}
      </div>
      <div>
        <h4 className="font-serif text-xl font-medium text-foreground mb-2 mt-2">{title}</h4>
        <p className="text-neutral/80 leading-relaxed text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}
