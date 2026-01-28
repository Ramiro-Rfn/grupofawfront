'use client';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'next/navigation';
import { setCookie } from 'nookies';
import { useForm } from 'react-hook-form';
import { Bars } from 'react-loader-spinner';
import * as yup from 'yup';

const schema = yup.object({
    name: yup.string().required(),
    email: yup.string().email().required(),
    password: yup.string().required(),
})

type FormData = {
    name: string
    email: string
    password: string
}

export function SignUpForm() {
    const {
        handleSubmit,
        register,
        formState: { isSubmitting },
    } = useForm({
        resolver: yupResolver(schema),
    })

    const router = useRouter();

    async function handleSubmitForm(data: FormData) {
        try {
            const response = await fetch(`http://localhost:3333/api/users`, {

                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({name: data.name, email: data.email, password: data.password}),
            })

            const { token } = await response.json()

            setCookie(undefined, 'grupofawtoken', token, {
                maxAge: 60 * 60 * 24 * 30,
            })

            router.push('/');
        } catch (error) {
            alert("Erro ao Cadastrar-se")
            console.log(error)
        }
    }

    return (
        <form className="flex flex-col gap-5" onSubmit={handleSubmit(handleSubmitForm)}>
             <div className='flex flex-col gap-2'>
                <label htmlFor="name">Nome</label>
                <div className="relative text-white-dark">
                    <input 
                      {...register('name')} 
                      id="name" type="name" 
                      placeholder="Digite seu Nome" 
                      className="w-full h-12 px-4 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200" />
                </div>
            </div>
            <div className='flex flex-col gap-2'>
                <label htmlFor="Email">Email</label>
                <div className="relative text-white-dark">
                    <input 
                      {...register('email')} 
                      id="Email" type="email" 
                      placeholder="Digite seu Email" 
                      className="w-full h-12 px-4 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200" />
                </div>
            </div>
            <div className='flex flex-col gap-2'>
                <label htmlFor="Password">Senha</label>
                <div className="relative text-white-dark">
                    <input 
                      {...register('password')} 
                      id="Password" type="password" 
                      placeholder="Digite sua senha" 
                      className="w-full h-12 px-4 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200" />
                </div>
            </div>

            <button type="submit" className=" flex-col w-full h-12 bg-green-500 text-white font-bold rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background transition-all duration-200 flex items-center justify-center gap-2">
                {isSubmitting ? (
                    <Bars
                        height="20"
                        width="20"
                        color="rgb(234 234 234)"
                        ariaLabel="bars-loading"
                        wrapperStyle={{}}
                        wrapperClass=""
                        visible={true}
                    />
                ) : (
                    'Entrar'
                )}
            </button>
        </form>
    );
};
