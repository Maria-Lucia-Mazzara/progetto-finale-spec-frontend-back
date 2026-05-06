// THIS FILE IS AUTO-GENERATED from types.ts - DO NOT EDIT DIRECTLY
import z from 'zod';


// Schema generated from types.ts Makeup type
export const MakeupSchema = z.object({
  id: z.number().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  title: z.string({ required_error: "Title is required" }),
  category: z.string({ required_error: "Category is required" }),
  brand: z.string(),
  price: z.number(),
  image: z.string().optional(),
  skinType: z.string(),
  rating: z.number(),
  description: z.string(),
}).strict(); // Add strict mode to reject extra properties


export function validateMakeup(data) {
  try {
    const result = MakeupSchema.parse(data);
    return { valid: true, data: result };
  } catch (error) {
    return { 
      valid: false, 
      errors: error.errors.map(err => ({
        field: err.path.join('.'),
        message: err.message
      }))
    };
  }
}

// Export all validators as a map for dynamic usage
export const validators = {
  "makeup": validateMakeup
};

// Export readonly properties for each type to prevent updates
export const readonlyProperties = {
  "makeup": []
};
