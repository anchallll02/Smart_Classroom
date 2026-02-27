const Card = ({ children }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition">
      {children}
    </div>
  );
};

export default Card;