"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { useAuthStore } from "@/store";
import { loginSchema, type LoginInput } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error, clearError } = useAuthStore();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginInput) => {
    clearError();
    try {
      await login(data.email, data.password);
      toast("Welcome back!", "success");
      router.push("/feed");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Login failed", "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-md p-8">
        <h1 className="text-2xl font-semibold text-text-primary mb-2">Sign in</h1>
        <p className="text-text-secondary text-sm mb-6">
          Welcome back to KTC
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                placeholder="••••••••"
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
            {isLoading ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <p className="text-text-secondary text-sm text-center mt-6">
          No account?{" "}
          <Link href="/register" className="text-teal hover:underline">
            Create one
          </Link>
        </p>
      </Card>
    </div>
  );
}