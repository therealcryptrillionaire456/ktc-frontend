"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { useAuthStore } from "@/store";
import { registerSchema, type RegisterInput } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";

export default function RegisterPage() {
  const router = useRouter();
  const { register: registerUser, isLoading, error, clearError } = useAuthStore();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterInput) => {
    clearError();
    try {
      await registerUser({
        email: data.email,
        password: data.password,
        display_name: data.display_name,
      });
      toast("Account created! Welcome to KTC.", "success");
      router.push("/feed");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Registration failed", "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-md p-8">
        <h1 className="text-2xl font-semibold text-text-primary mb-2">Create account</h1>
        <p className="text-text-secondary text-sm mb-6">
          Start tracking your savings with friends
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm text-text-secondary mb-1 block">Display name</label>
            <Input
              {...register("display_name")}
              type="text"
              placeholder="Your name"
              className="bg-surface-raised border-border"
            />
            {errors.display_name && (
              <p className="text-coral text-xs mt-1">{errors.display_name.message}</p>
            )}
          </div>

          <div>
            <label className="text-sm text-text-secondary mb-1 block">Email</label>
            <Input
              {...register("email")}
              type="email"
              placeholder="you@example.com"
              className="bg-surface-raised border-border"
            />
            {errors.email && (
              <p className="text-coral text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="text-sm text-text-secondary mb-1 block">Password</label>
            <div className="relative">
              <Input
                {...register("password")}
                type={showPassword ? "text" : "password"}
                placeholder="Min 8 chars, 1 upper, 1 number"
                className="bg-surface-raised border-border pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-coral text-xs mt-1">{errors.password.message}</p>
            )}
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <p className="text-text-secondary text-sm text-center mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-teal hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}