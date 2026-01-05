const AuthContainer = ({ image, children, type = "log" }: any) => {
  return (
    <div className="flex">
      {/* Left side with image */}
      <div
        className={
          type === "log" ? "hidden md:block w-[45%]" : "hidden xl:block w-[40%]"
        }
      >
        <img
          src={image}
          alt="Full-screen image"
          className="h-screen object-cover w-full"
        />
      </div>

      {/* Right side */}
      <div
        className={`w-full ${
          type === "reg" ? "xl:w-[60%]" : "md:w-[55%]"
        }  bg-white pt-20 px-5 md:px-10  lg:px-28 flex  justify-center overflow-scroll h-screen`}
      >
        {children}
      </div>
    </div>
  );
};
export default AuthContainer;
