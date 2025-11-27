'use client';

import { useForm } from 'react-hook-form';
import Input from '@/app/components/Input';
import Button from '@/app/components/Button';
import Card from '@/app/components/Card';

interface RegisterForm {
    name: string;
    email: string;
    password: string;
}

export default function RegisterPage() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterForm>();

    const onSubmit = (data: RegisterForm) => {
        alert(JSON.stringify(data, null, 2));
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <Card className="max-w-md w-full">
                <h1 className="text-xl font-semibold mb-4">Sign Up</h1>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <Input
                        label="Name"
                        placeholder="Jane Doe"
                        error={errors.name?.message}
                        {...register('name', { required: 'Name is required' })}
                    />

                    <Input
                        label="Email"
                        placeholder="you@example.com"
                        error={errors.email?.message}
                        {...register('email', {
                            required: 'Email required',
                            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' },
                        })}
                    />

                    <Input
                        type="password"
                        label="Password"
                        placeholder="•••••••"
                        error={errors.password?.message}
                        {...register('password', {
                            required: 'Password required',
                            minLength: { value: 6, message: 'At least 6 characters' },
                        })}
                    />

                    <div className="flex justify-end">
                        <Button type="submit" disabled={isSubmitting}>Create Account</Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
