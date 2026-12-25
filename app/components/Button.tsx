type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  color?: "blue" | "red" | "green" | "yellow";
};

const colorClasses = {
  blue: "bg-blue-500 hover:bg-blue-600",
  red: "bg-red-500 hover:bg-red-600",
  green: "bg-green-500 hover:bg-green-600",
  yellow: "bg-yellow-500 hover:bg-yellow-600",
};

export function Button({ children, onClick, color = "blue" }: ButtonProps) {
  return (
    <button
      className={`px-4 py-2 text-white rounded ${colorClasses[color]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
