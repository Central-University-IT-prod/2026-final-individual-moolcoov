const getStorageUsage = async () => {
  if (navigator.storage?.estimate) {
    const { quota, usage } = await navigator.storage.estimate();
    return { quota: quota ?? 0, usage: usage ?? 0 };
  }

  return { quota: 0, usage: 0 };
};

export const canStoreFile = async (size: number) => {
  const { quota, usage } = await getStorageUsage();
  const availableSpace = quota - usage;
  return availableSpace >= size;
};
