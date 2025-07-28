import { useRenderInfo } from "@uidotdev/usehooks";
import { useEffect } from "react";


export const useRenderInfoLog = () => {
    const info: any = useRenderInfo('main');
    useEffect(() => {
        if (info.renderCount > 10) {
            console.warn('App is rendering too many times!');
        }
    }, [info.renderCount]);
} 