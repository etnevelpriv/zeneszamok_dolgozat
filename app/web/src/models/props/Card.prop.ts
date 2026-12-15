import type { Zeneszam } from "../interfaces/Zeneszam.interface";

export interface Card_prop {
    zeneszam: Zeneszam
    setLoadingFunc: (boolValue: boolean) => void
    setErrMessFunc: (stringValue: string) => void
    setSuccMessFunc: (stringValue: string) => void

}