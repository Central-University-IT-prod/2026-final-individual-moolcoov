import React, { useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { canStoreFile } from "~/shared/api";
import { useAvatars } from "../provider";

export const useAvatarUpload = () => {
  const { addAvatar } = useAvatars();
  const inputRef = React.useRef<HTMLInputElement>(null);

  const openFileDialog = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file || !(await canStoreFile(file.size))) {
      return;
    }

    await addAvatar({
      id: uuidv4(),
      size: file.size,
      data: file,
      source: "uploaded",
    });

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return {
    inputRef,
    openFileDialog,
    handleFileChange,
  };
};
