'use server';

import { z } from 'zod';
import { PrismaClient } from '@prisma/client';
import { redirect } from 'next/navigation';

const prisma = new PrismaClient();

const InstallmentSchema = z.object({
  productId: z.string(),
  planType: z.string(),
  customerName: z.string().min(2),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(10),
  address: z.string().min(5),
  // In a real app, we'd handle file uploads via a storage service (S3/Uploadthing)
  // and pass the URLs here. For now, we'll simulate it.
  ghanaCardFront: z.string().optional(), 
  ghanaCardBack: z.string().optional(),
  selfie: z.string().optional(),
  paySlip: z.string().optional(),
});

export async function submitInstallmentApplication(formData: FormData) {
  const rawData = {
    productId: formData.get('productId'),
    planType: formData.get('planType'),
    customerName: formData.get('customerName'),
    customerEmail: formData.get('customerEmail'),
    customerPhone: formData.get('customerPhone'),
    address: formData.get('address'),
    // Simulate file upload success by just storing "uploaded" string or base64 if small
    // In production: await uploadFile(formData.get('ghanaCardFront'))
    ghanaCardFront: 'simulated_url_front',
    ghanaCardBack: 'simulated_url_back',
    selfie: 'simulated_url_selfie',
    paySlip: 'simulated_url_payslip',
  };

  const validatedFields = InstallmentSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to submit application.',
    };
  }

  const { data } = validatedFields;

  try {
    const application = await prisma.installmentApplication.create({
      data: {
        productId: data.productId,
        planType: data.planType,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        address: data.address,
        ghanaCardFront: data.ghanaCardFront || '',
        ghanaCardBack: data.ghanaCardBack || '',
        selfie: data.selfie || '',
        paySlip: data.paySlip || '',
        status: 'PENDING',
        shippingFeePaid: false, 
      },
    });

    // In a real flow, we would now redirect to Paystack to pay the shipping fee.
    // return redirect(`/pay/shipping/${application.id}`);
    
    return { success: true, applicationId: application.id };
  } catch (error) {
    console.error("Submission error:", error);
    return {
      message: 'Database Error: Failed to create application.',
    };
  }
}
