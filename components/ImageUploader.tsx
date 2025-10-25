"use client"; // This component must be a client component

import Image from "next/image";
import { useRef, useState } from "react";
import { toast } from "sonner";

const authenticator = async () => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/auth/imagekit`
    );
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Request failed with status ${response.status}: ${errorText}`
      );
    }

    const data = await response.json();
    const { signature, expire, token, publicKey } = data;
    return { signature, expire, token, publicKey };
  } catch (error) {
    console.error("Authentication error:", error);
    throw new Error("Authentication request failed");
  }
};

interface Props {
  onFileChange: (fileUrl: string) => void;
}

const UploadExample = ({ onFileChange }: Props) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);

  return (
    <>
      <input
        type="file"
        accept="image/*"
        className="hidden"
        ref={fileInputRef}
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            setFile(e.target?.files[0]);
            onFileChange(e.target?.files[0]?.name);
            toast("File uploaded successfully", {
              description: `${e.target?.files[0]?.name} has been uploaded.`,
            });
          } else {
            setFile(null);
            onFileChange("");
          }
        }}
      />
      <button
        className="upload-btn"
        onClick={(e) => {
          e.preventDefault();
          fileInputRef.current?.click();
        }}
      >
        <Image
          src="/icons/upload.svg"
          alt="Upload"
          width={20}
          height={20}
          className="object-contain"
        />
        <p className="text-base text-light-100">Upload a File</p>
      </button>
      {file && (
        <Image
          src={URL.createObjectURL(file)}
          alt="Uploaded Image"
          width={500}
          height={300}
          className="rounded-md mt-2"
        />
      )}
    </>
  );
};

export default UploadExample;
