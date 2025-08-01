export const Button = ({onClick}: {onClick: () => void}) => {
  return (
    <button onClick={onClick}
    className="px-8 py-4 text-2xl bg-green-500 hover:bg-green-600 text-white rounded-lg shadow-md transition duration-300 ease-in-out">
      Play online 
    </button>
  );
}