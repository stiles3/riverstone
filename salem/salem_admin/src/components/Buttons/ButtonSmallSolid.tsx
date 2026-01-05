const ButtonSmallSolid = ({ name, action, className = "" }: any) => {
  return (
    <button
      className={
        "px-6 py-4 rounded text-base text-white bg-[#000521] " + className
      }
      onClick={(e) => {
        e.preventDefault();
        action();
      }}
    >
      {name}
    </button>
  );
};
export default ButtonSmallSolid;
