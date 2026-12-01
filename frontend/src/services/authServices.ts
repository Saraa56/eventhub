import type { AuthResponse } from "../types/auth";

const mockUser ={
    email:"sotero@sotero.com",
    password: "Sara1272."
}
const mockRegisterUser = {
    name: "Sara",
    lastName: "Otero",
    email:"sotero@sotero.com",
    password: "Sara1272."
}

export async function login(email:string, password: string){
    return new Promise((resolve =>{
        setTimeout(() => {
            if(email === mockUser.email && password === mockUser.password){
                resolve({
                    success: true,
                    message: "Inicio de sesión exitoso"
                })
            }else{
                resolve({
                    success: false,
                    message: "Credenciales inválidas"
                })
            }
        },2000)
    }))
}

export async function register(
    name: string,
    lastName: string,
    email: string,
    password: string
): Promise<AuthResponse> {

    return new Promise((resolve) => {
        setTimeout(() => {

            if (
                !name.trim() ||
                !lastName.trim() ||
                !email.trim() ||
                !password.trim()
            ) {
                resolve({
                    success: false,
                    message: "Todos los campos son obligatorios"
                });
                return;
            }

            if (
                email.trim().toLowerCase() ===
                mockRegisterUser.email.toLowerCase()
            ) {
                resolve({
                    success: false,
                    message: "El correo ya está registrado"
                });
                return;
            }

            resolve({
                success: true,
                message: "Registro exitoso"
            });

        }, 2000);
    });
}