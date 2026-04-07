import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from '@/components/ui/input'
import { RiMailLine, RiLockPasswordLine, RiLoginBoxLine } from "@remixicon/react"
import { UsersService } from "@/admin/services/users.service"
import { useAuthStore } from "@/system/shared/store/authStore"

export const LoginForm = () => {
    const [form, setForm] = useState({
        email: "",
        password: ""
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    
    const navigate = useNavigate()
    const setAuth = useAuthStore(state => state.setAuth)

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        
        const userService = new UsersService()
        try {
            console.log("Iniciando sesión con:", form.email)
            const response = await userService.login(form.email, form.password)
            console.log("Respuesta login:", response)

            if (response && response.token) {
                setAuth(response.token, {
                    user_id: response.user_id,
                    role_cd: null
                })
                navigate("/library/dashboard")
            } else {
                setError("Credenciales inválidas")
            }
        } catch (error: any) {
            console.error("Error en login:", error)
            setError(error.response?.data?.message || "Error al conectar con el servidor")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='flex flex-col items-center justify-center min-h-screen bg-background p-4'>
            <form onSubmit={handleLogin} className='flex flex-col items-center justify-center gap-6 p-8 border border-border rounded-xl shadow-lg bg-card w-full max-w-md transition-all animate-in fade-in zoom-in duration-500'>

                <div className="text-center space-y-2 mb-4">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Bienvenido</h1>
                    <p className="text-muted-foreground text-sm">Biblioteca Digital USPG</p>
                </div>

                {error && (
                    <div className="w-full p-3 bg-red-50 border border-red-100 text-red-600 text-xs rounded-md text-center animate-shake">
                        {error}
                    </div>
                )}

                <div className="relative w-full">
                    <RiMailLine className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 pointer-events-none" />
                    <Input
                        className="pl-10 h-11 text-foreground bg-background"
                        placeholder='Correo electrónico'
                        type='email'
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                    />
                </div>

                <div className="relative w-full">
                    <RiLockPasswordLine className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 pointer-events-none" />
                    <Input
                        className="pl-10 h-11 text-foreground bg-background"
                        placeholder='Contraseña'
                        type='password'
                        autoComplete="current-password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                    />
                </div>

                <Button type="submit" disabled={loading} className='w-full h-11 text-sm font-semibold transition-transform active:scale-[0.98] mt-2'>
                    {loading ? "Iniciando..." : (
                        <div className="flex items-center">
                            <RiLoginBoxLine className="mr-2 w-5 h-5" />
                            Iniciar Sesión
                        </div>
                    )}
                </Button>

                <p className="text-xs text-center text-muted-foreground mt-4">
                    Al iniciar sesión, aceptas nuestros términos y condiciones.
                </p>
            </form>
        </div>
    )
}