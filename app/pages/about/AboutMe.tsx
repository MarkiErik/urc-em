import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler, type SubmitErrorHandler } from "react-hook-form";
import { Form } from "react-router";
import z from "zod";


const formSchema = z.object({
  name: z.string().min(2).max(50),
  age: z.number({
    message: "Vek musi byt vyplneny",
  }).min(1, {
    message: 'minimalne vek 1 rok'
  })
})

type FormSchema = z.infer<typeof formSchema>

export function AboutMe() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: 0,
      name: ''
    },
  });

  const onSubmit: SubmitHandler<FormSchema> = (data) => console.log("Form data:", data);

  return (
    <div className='bg-amber-950 text-white min-h-screen flex flex-col items-center justify-center'>
      <Form
        onSubmit={handleSubmit(onSubmit)}
        className='flex flex-col gap-4 p-8 bg-gray-800 rounded-lg shadow-lg w-full max-w-md'
      >
        <label htmlFor="age" className="text-sm font-bold">Age</label>
        <input
          id="age"
          {...register('age', { required: 'Age is required' })}
          className='px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 text-white'
        />
        {errors.age && <p className='text-red-500 text-sm'>{errors.age?.message}</p>}

        <hr className='border-gray-700' />

        <label htmlFor="name" className="text-sm font-bold">Name</label>
        <input
          id="name"
          {...register('name', { required: 'Name is required' })}
          className='px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 text-white'
        />
        {errors.name && <p className='text-red-500 text-sm'>{errors.name?.message}</p>}

        <button
          type="submit"
          className='mt-4 px-4 py-2 bg-amber-600 hover:bg-amber-700 rounded-md cursor-pointer text-white font-bold'
        >
          Submit
        </button>
      </Form>
    </div>
  );
}
