import React, { useState } from 'react';
import { z } from 'zod';

// Define the Zod schema for validation
const formSchema = z.object({
  name: z.string().min(1, { message: "Name is required." }),
  // Coerce (convert) age from string to number and validate
  age: z.coerce.number().min(1, { message: "Please enter a valid age." }),
});

// Infer the type from the schema
type FormSchema = z.infer<typeof formSchema>;

export function FormDataPage() {
  // State to hold formatted validation errors
  const [errors, setErrors] = useState<z.ZodFormattedError<FormSchema> | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formValues = Object.fromEntries(formData);

    // Validate form values against the schema
    const result = formSchema.safeParse(formValues);

    if (result.success) {
      // On success, clear errors and log the type-safe data
      setErrors(null);
      console.log("Form data (validated):", result.data);
      // Optionally reset the form
      // event.currentTarget.reset();
    } else {
      // On failure, format and set the errors
      setErrors(result.error.format());
    }
  };

  return (
    <div className='bg-amber-950 text-white min-h-screen flex flex-col items-center justify-center'>
      <form
        onSubmit={handleSubmit}
        className='flex flex-col gap-4 p-8 bg-gray-800 rounded-lg shadow-lg w-full max-w-md'
        noValidate // Prevent default browser validation UI
      >
        <label htmlFor="age" className="text-sm font-bold">Age</label>
        <input
          id="age"
          name="age"
          type="number"
          className='px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 text-white'
        />
        {errors?.age && <p className='text-red-500 text-sm'>{errors.age._errors[0]}</p>}

        <hr className='border-gray-700' />

        <label htmlFor="name" className="text-sm font-bold">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          className='px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 text-white'
        />
        {errors?.name && <p className='text-red-500 text-sm'>{errors.name._errors[0]}</p>}

        <button
          type="submit"
          className='mt-4 px-4 py-2 bg-amber-600 hover:bg-amber-700 rounded-md cursor-pointer text-white font-bold'
        >
          Submit
        </button>
      </form>
    </div>
  );
}
