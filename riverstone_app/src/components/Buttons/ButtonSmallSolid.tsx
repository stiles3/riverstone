const ButtonSmallSolid = ({
  name,
  action,
  className = "",
  disabled = false,
}: any) => {
  return (
    <button
      disabled={disabled}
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
