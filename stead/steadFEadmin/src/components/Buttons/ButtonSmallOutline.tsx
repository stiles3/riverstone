const ButtonSmallOutline = ({ name, action }: any) => {
  return (
    <button
      className="px-6 py-4 rounded text-white text-base border-[#F2F8FB] border-[1px] bg-transparent hover:text-[#7EB7D7] hover:border-[#7EB7D7]"
      onClick={(e) => {
        e.preventDefault();
        action();
      }}
    >
      {name}
    </button>
  );
};
export default ButtonSmallOutline;

