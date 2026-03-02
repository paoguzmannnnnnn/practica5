import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { registerUser } from '../../services/authService';
import { useAuthStore } from '../../store/authStore';

export default function Register() {
    const navigate = useNavigate()
    const { setUser } = useAuthStore()
    const [firebaseError, setFirebaseError] = useState('')

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm()

    const onSubmit = async (data) => {
        try {
            setFirebaseError('')

            const userCredential = await registerUser(
                data.email,
                data.password,
                data.fullName
            )

            setUser(userCredential.user)

            navigate('/dashboard') 
        } catch (error) {
            setFirebaseError('Ocurrió un error al registrar el usuario. Intenta nuevamente.')
        }
    }
    return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="card max-w-md w-full">
        <h2 className="text-2xl font-bold text-center mb-6">
          Crear Cuenta
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Nombre Completo */}
          <div>
            <label className="block mb-1 font-medium">
              Nombre Completo
            </label>
            <input
              type="text"
              className="input-field"
              {...register('fullName', {
                required: 'El nombre es obligatorio',
                minLength: {
                  value: 3,
                  message: 'El nombre debe tener al menos 3 caracteres'
                }
              })}
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">
              Correo Electrónico
            </label>
            <input
              type="email"
              className="input-field"
              {...register('email', {
                required: 'El correo es obligatorio',
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: 'Formato de correo inválido'
                }
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Contraseña */}
          <div>
            <label className="block mb-1 font-medium">
              Contraseña
            </label>
            <input
              type="password"
              className="input-field"
              {...register('password', {
                required: 'La contraseña es obligatoria',
                minLength: {
                  value: 6,
                  message: 'La contraseña debe tener al menos 6 caracteres'
                }
              })}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Error Firebase */}
          {firebaseError && (
            <p className="text-red-600 text-sm text-center">
              {firebaseError}
            </p>
          )}

          {/* Botón */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full"
          >
            {isSubmitting ? 'Registrando...' : 'Registrarse'}
          </button>

          {/* Link Login */}
          <p className="text-center text-sm mt-4">
            ¿Ya tienes cuenta?{' '}
            <Link
              to="/login"
              className="text-blue-600 hover:underline font-medium"
            >
              Inicia sesión aquí
            </Link>
          </p>

        </form>
      </div>
    </div>
    );
}
