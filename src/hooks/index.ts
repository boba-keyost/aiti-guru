import {type DependencyList, type EffectCallback, useEffect, useRef} from "react";

export function useOnMountUnsafe(effect: EffectCallback, deps: DependencyList = [], refVal: boolean | string | number = true) {
    const initialized = useRef<boolean | string | number>(false);

    useEffect(() => {
        if (!initialized.current || initialized.current !== refVal) {
            initialized.current = refVal;
            effect();
        }
    }, deps);
}