import React, { useRef } from "react";
import upload from "../../assets/upload.svg";

const BasicUploadsolid: React.FC<any> = ({
  label,
  selectedFile,
  handleFileSelect,
}: any) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  // const [selectedFile, setSelectedFile] = useState<File | null>(null);

  /*   const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setSelectedFile(file || null);
  }; */

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div>
      <label className=" text-[#171717] text-base">{label}</label>
      <div className="mt-2 py-6 flex flex-col items-center justify-center bg-[#F2F8FB] border-dashed border-[#ffedd4] border-[1px] h-auto rounded-[4px] w-full text-[#171717] px-20 text-center">
        {/* Hidden file input */}
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileSelect}
        />

        {/* Upload icon */}
        <div
          className="flex items-center justify-center w-16 h-16  rounded-full  cursor-pointer mb-4"
          onClick={handleUploadClick}
        >
          <img src={upload} />
        </div>

        {/* Selected file name */}
        {selectedFile && <p className="text-gray-600">{selectedFile.name}</p>}

        {/* Upload instructions */}
        <p className="text-gray-600">Upload or drag and drop your file here</p>
      </div>
    </div>
  );
};

export default BasicUploadsolid;
