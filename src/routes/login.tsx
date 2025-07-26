import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ErrorText } from '@/components/ui/errorText';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { zodResolver } from '@hookform/resolvers/zod';
import { createFileRoute, Link } from '@tanstack/react-router';
import { Eye, EyeOff, Users } from 'lucide-react';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

export const Route = createFileRoute('/login')({
  component: Login,
});

const loginUserSchema = z.object({
  email: z.email('Please enter a valid email'),
  password: z
    .string()
    .nonempty('Password is required')
    .min(4, 'Password must contain atleast 4 characters'),
});

type LoginUser = z.infer<typeof loginUserSchema>;

function Login() {
  const form = useForm<LoginUser>({
    resolver: zodResolver(loginUserSchema),
  });
  const { register, handleSubmit, formState } = form;
  const { errors, isSubmitting } = formState;

  const [showPassword, setShowPassword] = useState(false);

  const onSubmit: SubmitHandler<LoginUser> = async (user) => {
    console.log(user);
    toast.error('Hello');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      {/* Logo/Brand Section */}
      <div className="flex flex-col justify-center items-center mb-8">
        <div className="w-16 h-16 flex justify-center items-center rounded-full bg-slate-950 mb-4">
          <Users color="#fff" size={24} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">SplitShare</h1>
        <p className="text-slate-600 mt-1">Welcome back!</p>
      </div>

      {/* Form */}
      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Sign In</CardTitle>
          <CardDescription>
            Enter your credentials to access your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" aria-required="true">
                Email
              </Label>
              <Input
                id="email"
                {...register('email')}
                aria-invalid={errors.email ? 'true' : 'false'}
              />
              {!!errors.email && <ErrorText>{errors.email.message}</ErrorText>}
            </div>
            <div className="space-y-2 relative">
              <Label htmlFor="password" aria-required="true">
                Password
              </Label>
              <Input
                id="password"
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                aria-invalid={errors.password ? 'true' : 'false'}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-8 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
              {!!errors.password && (
                <ErrorText>{errors.password.message}</ErrorText>
              )}
            </div>

            <Button
              type="submit"
              className="w-full mt-4"
              disabled={isSubmitting}
            >
              Sign In
            </Button>
          </form>

          <hr className="mt-8 mb-2 mx-auto w-full " />

          {/* Signup Link */}
          <div className="flex justify-center items-center gap-1">
            <p className="text-sm text-gray-600">{"Don't have an account?"}</p>
            <Link to="/signup">
              <Button
                variant="ghost"
                className="text-slate-900 font-medium p-2"
              >
                Sign up
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
