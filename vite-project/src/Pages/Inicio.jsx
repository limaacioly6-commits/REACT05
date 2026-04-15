import { useEffect, useState } from 'react'
import AnunciosPage from '../Components/Anuncios';

function InicioPage() {
    const [state, setState] = useState(false)

    
    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        senha: ''
    })

    
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value 
        });
    }

    
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Dados capturados com sucesso:", formData);
        alert(`Bem-vindo, ${formData.nome}! Verifique o console.`);
        
    }

    const navigation = [
        { title: "Anúncios", path: "javascript:void(0)" },
        { title: "Meus Anúncios", path: "javascript:void(0)" },
        { title: "Política de uso", path: "javascript:void(0)" },
        { title: "Fale Conosco", path: "javascript:void(0)" }
    ]

    useEffect(() => {
        document.onclick = (e) => {
            const target = e.target;
            if (!target.closest(".menu-btn")) setState(false);
        };
    }, [])

    

    return (
        <>
        <nav>

        </nav>
        <AnunciosPage></AnunciosPage>
        </>
    )
}

export default InicioPage;