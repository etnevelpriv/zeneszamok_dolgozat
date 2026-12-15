import type { Zeneszam } from "../interfaces/Zeneszam.interface";

export interface List_prop {
    zeneszamok: Zeneszam[];
    setLoadingFunc: (boolValue: boolean) => void
    setErrMessFunc: (stringValue: string) => void
    setSuccMessFunc: (stringValue: string) => void
}