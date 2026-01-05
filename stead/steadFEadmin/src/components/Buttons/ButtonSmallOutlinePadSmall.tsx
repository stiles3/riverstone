const ButtonSmallOutlinePadSmall = ({ name, action }: any) => {
  return (
    <button
      className="px-6 py-2 rounded text-white text-base border-[#F2F8FB] border-[1px] bg-transparent hover:text-[#7EB7D7] hover:border-[#7EB7D7]"
      style={{ height: "fit-content" }}
      onClick={(e) => {
        e.preventDefault();
        action();
      }}
    >
      {name}
    </button>
  );
};
export default ButtonSmallOutlinePadSmall;
