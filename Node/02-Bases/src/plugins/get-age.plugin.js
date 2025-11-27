import getAge from "get-age";

export const getAgePlugin = (cumpleaños) =>{
    if (!cumpleaños) return new Error('cumpleaños no es requerida');

    return getAge(cumpleaños);
} 