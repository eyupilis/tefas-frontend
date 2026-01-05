export function Footer() {
  return (
    <footer className="glass-card px-6 py-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-center sm:text-left">
        <p className="text-xs text-muted-foreground">
          This analysis is for educational purposes only. Not investment advice.
        </p>
        <p className="text-xs text-muted-foreground">
          YBSB 4007 - Deep Learning Term Project
        </p>
      </div>
    </footer>
  );
}
