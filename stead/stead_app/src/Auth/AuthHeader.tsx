const AuthHeader = ({ title, desc }: any) => {
  return (
    <div className="text-[#2C404B] w-full">
      <h4 className="font-Inter text-[32px] font-medium mb-6">{title}</h4>
      <p className="font-Inter text-base font-normal text-[#686868]">{desc}</p>
      <div className="py-10">
        <hr />
      </div>
    </div>
  );
};
export default AuthHeader;
