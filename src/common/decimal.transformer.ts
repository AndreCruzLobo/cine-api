import type { ValueTransformer } from 'typeorm';

export const decimalTransformer: ValueTransformer = {
  to(value: number | string | null): number | string | null {
    return value;
  },
  from(value: number | string | null): number | null {
    return value === null ? null : Number(value);
  },
};
