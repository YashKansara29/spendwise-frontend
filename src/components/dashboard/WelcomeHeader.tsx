interface WelcomeHeaderProps {
  userName: string;
}

export function WelcomeHeader({ userName }: WelcomeHeaderProps) {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mb-8">
      <h1 className="text-3xl mb-2">
        Welcome back, {userName} 👋
      </h1>
      <p className="text-muted-foreground">{currentDate}</p>
    </div>
  );
}
