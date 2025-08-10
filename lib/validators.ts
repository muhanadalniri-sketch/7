import { z } from 'zod';

export const WOValidator = z.object({
  woNumber: z.string().min(1),
  description: z.string().optional(),
  date: z.string().min(1),
  status: z.enum(['Open','WaitForApproval','Approved','Completed'])
});

export const WNSCValidator = z.object({
  wnscNumber: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().optional()
});
