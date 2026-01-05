import logo from "@/assets/images/logo2.png";

interface PageLoaderProps {
  className?: string;
}

const PageLoader = ({ className }: PageLoaderProps) => {
  return (
    <div className="h-svh w-full flex justify-center items-center">
      <div
        className={`flex items-center space-x-2 relative py-6 animate-pulse ${className}`}
      >
        <img src={logo} className="w-[52.29px] h-[52.91px]" />

        <span>Credit Veto</span>
      </div>
    </div>
  );
};
export default PageLoader;
