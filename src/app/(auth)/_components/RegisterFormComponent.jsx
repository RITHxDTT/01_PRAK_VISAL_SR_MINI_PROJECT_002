"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { registerAction } from "../../../service/auth.service"
import { Button } from "@heroui/react";

export function RegisterComponents({ generations = [], classrooms = [] }) {
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      birthDate: "",
      generationId: "",
      classroomId: "",
    },
  });

  const onSubmit = async (data) => {
    setSubmitError("");

    const res = await registerAction(data);
    if (res?.error) {
      setSubmitError(res.error);
    } else {
      
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-lg space-y-4">
      {submitError && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {submitError}
        </div>
      )}

      <input
        type="text"
        placeholder="First Name"
        {...register("firstName", { required: true })}
        className="input-field"
      />
      <input
        type="text"
        placeholder="Last Name"
        {...register("lastName", { required: true })}
        className="input-field"
      />
      <input
        type="email"
        placeholder="Email"
        {...register("email", { required: true })}
        className="input-field"
      />
      <input
        type="password"
        placeholder="Password"
        {...register("password", { required: true })}
        className="input-field"
      />
      <input
        type="date"
        placeholder="Birth Date"
        {...register("birthDate", { required: true })}
        className="input-field"
      />

      <select {...register("generationId", { required: true })} className="input-field">
        <option value="">Select Generation</option>
        {generations.map((gen) => (
          <option key={gen.id} value={gen.id}>
            {gen.name}
          </option>
        ))}
      </select>

      <select {...register("classroomId", { required: true })} className="input-field">
        <option value="">Select Classroom</option>
        {classrooms.map((cls) => (
          <option key={cls.id} value={cls.id}>
            {cls.name}
          </option>
        ))}
      </select>

      <Button type="submit" variant="solid" className="w-full py-3 text-white bg-lime-500 rounded-full hover:bg-lime-400">
        Register
      </Button>
    </form>
  );
}