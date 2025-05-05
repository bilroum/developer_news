import { useEffect, useState } from "react";
import { usePage } from "@inertiajs/react";

export default function useFlashMessage() {
    const { flash } = usePage().props;
    const [flashMessage, setFlashMessage] = useState(flash?.message || "");
    const [flashType, setFlashType] = useState(flash?.type || "success");

    useEffect(() => {
        if (flash?.message) {
            setFlashMessage(flash.message);
            setFlashType(flash.type || "success");
        }
    }, [flash]);

    return {
        flashMessage,
        flashType,
        setFlashMessage,
    };
}
