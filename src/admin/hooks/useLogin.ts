import { useState } from "react"
import { UsersService } from "../services/users.service"

export const userLogin = () => {
    const [form, setForm] = useState({
        email: "",
        password: ""
    })

    const handleLogin = async () => {
        const userService = new UsersService()
        try {
            console.log("Iniciando sesión con:", form.email)
            const response = await userService.login(form.email, form.password)
            console.log("Login exitoso:", response)
            // Aquí podrías manejar la redirección o guardar el token
        } catch (error) {
            console.error("Error en el login:", error)
        }
    }

    return {
        form,
        setForm,
        handleLogin
    }
}