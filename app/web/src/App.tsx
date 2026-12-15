import "bootstrap/dist/css/bootstrap.min.css";
import type { Zeneszam } from "./models/interfaces/Zeneszam.interface";
import { List } from "./components/List/List";
import { useEffect, useState } from "react";
export const App = function () {
  const [zeneszamok, setZeneszamok] = useState<Zeneszam[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errMess, setErrMess] = useState<string | null>(null);
  const [succMess, setSuccMess] = useState<string | null>(null);

  useEffect(() => {
    const innerFunc = async function () {
      try {
        const rawResp = await fetch("http://localhost:3000/zeneszamok");
        if (!rawResp.ok) {
          throw new Error("Hiba történt a fetch során.")
        }
        const data = await rawResp.json();
        console.log(data)
        setZeneszamok(data);
      } catch (err: Error | any) {
        err.message ? setErrMess(err.message) : setErrMess("Ismeretlen hiba történt");
      } finally {
        setLoading(false);
      }
    }
    innerFunc()
  }, [loading]);

  const setLoadingFunc = function (boolValue: boolean) {
    setLoading(boolValue);
  }
  const setErrMessFunc = function (stringValue: string) {
    setErrMess(stringValue);
  }

  const setSuccMessFunc = function (stringValue: string) {
    setSuccMess(stringValue);
  }


  return (
    <div className="container">
      <h2>Zeneszamok</h2>
      {!loading ? (
        <div className="container-body">
          {errMess && (<div className="err-modal">
            <div className="err-header">
              Hiba történt!
              <button onClick={() => {
                setErrMess(null)
              }}>X</button>
            </div>
            <div className="err-body">
              <p>{errMess}</p>
            </div>
          </div>)}
          {succMess && (<div className="succ-modal">
            <div className="succ-header">
              Sikeres művelet!
              <button onClick={() => {
                setSuccMess(null)
              }}>X</button>
            </div>
            <div className="err-body">
              <p>{succMess}</p>
            </div>
          </div>)}

          <List zeneszamok={zeneszamok} setErrMessFunc={setErrMessFunc} setLoadingFunc={setLoadingFunc} setSuccMessFunc={setSuccMessFunc}></List>
        </div>
      ) : (<h3>Betoltes...</h3>)}
    </div>
  )
};