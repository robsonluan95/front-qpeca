import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

// Configuração global do NProgress
NProgress.configure({
    showSpinner: false,
    trickleSpeed: 200,
    minimum: 0.1
});

export const LoadingBar: React.FC = () => {
    const location = useLocation();

    useEffect(() => {
        // Inicia a barra quando a localização muda
        NProgress.start();

        // Finaliza após um pequeno delay para garantir que a página renderizou
        const timer = setTimeout(() => {
            NProgress.done();
        }, 300);

        return () => {
            clearTimeout(timer);
            NProgress.done();
        };
    }, [location]);

    return null; // O componente não renderiza nada visualmente, o NProgress cuida disso no DOM
};
