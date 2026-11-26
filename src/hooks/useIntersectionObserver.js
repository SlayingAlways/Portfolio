import { useState, useEffect } from 'react';

export const useIntersectionObserver = () =>{
    const [hasAnimated,sethasAnimated] = useState({});
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        sethasAnimated(prev => ({
                            ...prev,
                            [entry.target.id]: true
                        }));
                    }
                });
            },
            {threshold:0.1}
        );

        document.querySelectorAll('[id]').forEach((el) => observer.observe(el));
        
        return () => {
            observer.disconnect();
        }
    }, []);
    return hasAnimated;
};
