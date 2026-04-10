"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../../lib/registerSchema"; 
import { registerAction } from "../../../action/auth.action";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function RegisterComponents() {
  const [submitError, setSubmitError] = useState("");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      birthDate: "",
    },
  });

  const onSubmit = async (data) => {
    setSubmitError("");
    const res = await registerAction(data);

    if (res?.error) {
      setSubmitError(res.error);
      toast.error(res.error);
    } else {
      toast.success("Account created successfully!");
    }
  };

  const inputStyle = "mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none ring-lime-400/20 focus:border-lime-400 focus:ring-2 transition-all";
  const labelStyle = "block text-sm font-medium text-gray-700 ml-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-lg space-y-5" noValidate>
      {submitError && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {submitError}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelStyle}>First Name</label>
          <input
            {...register("firstName")}
            placeholder="Bunnarith"
            className={inputStyle}
          />
          {errors.firstName && <p className="mt-1 text-xs text-red-500">{errors.firstName.message}</p>}
        </div>
        <div>
          <label className={labelStyle}>Last Name</label>
          <input
            {...register("lastName")}
            placeholder="Yung"
            className={inputStyle}
          />
          {errors.lastName && <p className="mt-1 text-xs text-red-500">{errors.lastName.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelStyle}>Email Address</label>
        <input
          {...register("email")}
          type="email"
          placeholder="user@example.com"
          className={inputStyle}
        />
        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
      </div>

      <div>
        <label className={labelStyle}>Password</label>
        <input
          {...register("password")}
          type="password"
          placeholder="••••••••"
          className={inputStyle}
        />
        {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
      </div>

      <div>
        <label className={labelStyle}>Date of Birth</label>
        <input
          {...register("birthDate")}
          type="date"
          className={inputStyle}
        />
        {errors.birthDate && <p className="mt-1 text-xs text-red-500">{errors.birthDate.message}</p>}
      </div>

      <Button 
        type="submit" 
        isLoading={isSubmitting}
        className="w-full rounded-full bg-lime-400 py-6 text-sm font-bold text-gray-900 shadow-sm transition hover:bg-lime-300 mt-4"
      >
        Register Now
      </Button>
    </form>
  );
}