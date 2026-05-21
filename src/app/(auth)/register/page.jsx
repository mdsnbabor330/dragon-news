"use client";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

const RegisterPage = () => {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const handleLoginFunc = async (data) => {
    const { email, name, photo, password } = data;

    const { data: res, error } = await authClient.signUp.email({
      name: name, // required
      email: email, // required
      password: password, // required
      image: photo,
      callbackURL: "/login",
    });

    if (error) {
      toast.error(error.message);
    }
    if (res) {
      toast.success("Register Successfull");
      router.push("/login");
    }
  };

  return (
    <div className="container mx-auto h-80vh flex items-center justify-center mt-10">
      <div className="card shadow-sm border border-gray-200 w-100 p-4 bg-white">
        <h1 className="text-2xl font-bold text-center py-8 border-b border-gray-200">
          Register Your Account
        </h1>
        <div className="mt-8">
          <form
            className="fieldset space-y-2"
            onSubmit={handleSubmit(handleLoginFunc)}
          >
            <fieldset className="space-y-1">
              <label className="label text-[17px] font-medium">Name</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter your name"
                {...register("name", { required: "Name field is required" })}
              />
              {errors.name && (
                <p className="text-red-500">{errors.name.message}</p>
              )}
            </fieldset>
            <fieldset className="space-y-1">
              <label className="label text-[17px] font-medium">Photo URL</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter photo URL"
                {...register("photo", { required: "Photo field is required" })}
              />
              {errors.photo && (
                <p className="text-red-500">{errors.photo.message}</p>
              )}
            </fieldset>
            <fieldset className="space-y-1">
              <label className="label text-[17px] font-medium">Email</label>
              <input
                type="email"
                className="input w-full"
                placeholder="Enter your email"
                {...register("email", { required: "Email field is required" })}
              />
              {errors.email && (
                <p className="text-red-500">{errors.email.message}</p>
              )}
            </fieldset>
            <fieldset className="space-y-1 relative">
              <label className="label text-[17px] font-medium">Password</label>
              <input
                type={isShowPassword ? "text" : "password"}
                className="input w-full"
                placeholder="Enter Your password"
                {...register("password", {
                  required: "Password field is required",
                })}
              />
              <span
                onClick={() => setIsShowPassword(!isShowPassword)}
                className="absolute right-3 top-10.5 cursor-pointer"
              >
                {isShowPassword ? (
                  <FaEye className="text-gray-500" size={16} />
                ) : (
                  <FaEyeSlash className="text-gray-500" size={16} />
                )}
              </span>
              {errors.password && (
                <p className="text-red-500">{errors.password.message}</p>
              )}
            </fieldset>
            <div>
              <label className="label font-medium">
                <input
                  type="checkbox"
                  className="checkbox"
                  {...register("checkbox", {
                    required: "Checkbox field is required",
                  })}
                />
                Accept Term & Conditions
              </label>
              {errors.checkbox && (
                <p className="text-red-500">{errors.checkbox.message}</p>
              )}
            </div>
            <button
              type="submit"
              className="btn block bg-gray-700 text-white mt-4 w-full"
            >
              Register
            </button>
          </form>
          <p className="text-gray-700 text-center py-3 font-medium">
            Already Have An Account?{" "}
            <Link href={"/login"} className="text-orange-600 font-bold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
