export const formatarDataISO = (data: Date): string => {
  return data.toISOString();
};

export const criarData = (isoString: string): Date => {
  return new Date(isoString);
};