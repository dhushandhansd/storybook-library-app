import { useEffect, useState } from "react"

const useGetLocalStorageValue = () => {
    const [localValue, setLocalValue] = useState<Array<Object> | null>(null)

    useEffect(() => {
        const getLocalStorageValue = () => {
            let value = localStorage.getItem('notes');
            if(value) {
                setLocalValue(JSON.parse(value))
            } else {
                setLocalValue(null);
            }
        }
        getLocalStorageValue();
    }, [])

    return {localStorageValue: localValue};
}


export default useGetLocalStorageValue;