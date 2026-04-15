import { useState } from "react"

export default function LoginPage() {
    // 1. Correção da inicialização do useState (com parênteses e valores iniciais)
    const [formatLogin, setFormatLogin] = useState({
        email: "",
        senha: ""
    })

    // 2. Função para capturar as mudanças nos inputs
    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormatLogin({
            ...formatLogin,
            [name]: value
        })
    }

    // 3. Função para processar o clique no botão
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Dados de Login capturados:", formatLogin)
        // Aqui você faria a integração com seu backend ou ERP
    }

    return (
        <main className="w-full h-screen flex flex-col items-center justify-center px-4">
            <div className="max-w-sm w-full text-gray-600">
                <div className="text-center">
                    <img src="https://logodownload.org/wp-content/uploads/2016/10/olx-logo-0.png" width={150} className="mx-auto" alt="Logo" />
                    <div className="mt-5 space-y-2">
                        <h3 className="text-gray-800 text-2xl font-bold sm:text-3xl">Acesse sua conta</h3>
                        <p className="">Não tem uma conta? <a href="javascript:void(0)" className="font-medium text-indigo-600 hover:text-indigo-500">Cadastre-se</a></p>
                    </div>
                </div>
                <form
                    onSubmit={handleSubmit} // Chamando a função de captura no envio
                    className="mt-8 space-y-5"
                >
                    <div>
                        <label className="font-medium">
                            E-mail
                        </label>
                        <input
                            type="email"
                            name="email" // Importante: deve ser igual à chave no useState
                            value={formatLogin.email}
                            onChange={handleInputChange} // Captura a digitação
                            placeholder="Seu e-mail cadastrado"
                            required
                            className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                        />
                    </div>
                    <div>
                        <label className="font-medium">
                            Senha
                        </label>
                        <input
                            type="password"
                            name="senha" // Importante: deve ser igual à chave no useState
                            value={formatLogin.senha}
                            onChange={handleInputChange} // Captura a digitação
                            placeholder="Sua senha"
                            required
                            className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full px-4 py-2 text-white font-medium bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-600 rounded-lg duration-150"
                    >
                        Entrar
                    </button>
                    <div className="text-center">
                        <a href="javascript:void(0)" className="hover:text-indigo-600">Esqueceu a senha?</a>
                    </div>
                </form>
            </div>
        </main>
    )
}