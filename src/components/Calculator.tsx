import React, { useRef, useState, useEffect } from "react"
import PrevCalc from "./PrevCalc";

type CalculatorProps = {
    darkT: boolean;
}

const Calculator: React.FC<CalculatorProps> = ({darkT}) => {
    const [n1, setN1] = useState<number | string>("");
    const [n2, setN2] = useState<number | string>("");
    const [op, SetOp] = useState<string>("");
    const [result, setResult] = useState<number | string | null>("");
    const [history, setHistory] = useState<string[]>([]);

    const n1Ref = useRef<HTMLInputElement | null>(null)
    const n2Ref = useRef<HTMLInputElement | null>(null)
    const opRef = useRef<HTMLSelectElement | null>(null)

    useEffect(() => {
        n1Ref.current?.focus();
        localStorage.setItem("prevOperations",history.toString())
    }, [result])

    useEffect(()=>{
        const saved = localStorage.getItem("prevOperations");
        if(saved) setHistory(saved.split(","))
    }, [])
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (n1 === "") {
            alert("Kérem adjon meg egy számot!")
            n1Ref.current?.focus();
            return
        }
        if (n2 === "") {
            alert("Kérem adjon meg értéket")
            n2Ref.current?.focus();
            return
        }
        if (op === "") {
            alert("adja meg a muveletet")
            opRef.current?.focus();
            return
        }
        let calcResult;
        const num1 = Number(n1)
        const num2 = Number(n2)
        switch (op) {
            case "+": calcResult = num1 + num2;
                break
            case "-": calcResult = num1 - num2
                break
            case "*": calcResult = num1 * num2;
                break
            case "/":
                calcResult = num2 === 0 ? null : num1 / num2
                break
            default: calcResult = null
                break
        }
        setResult(calcResult)
        setHistory(prev=>calcResult ? [...prev , `${num1} ${op} ${num2}= ${calcResult}`]: prev)
    }

    const handleReset = () => {
        setN2("")
        setN1("")
        SetOp("")
        setResult("")
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="w-[70vw]  flex flex-col gap-7 items-center">
            <article>
                <input
                    ref={n1Ref}
                    type="number"
                    placeholder="Első szám"
                    className="text-3xl text-center  p-1 shadow-xl/30 shadow-black-50/50"
                    onChange={e => setN1(e.target.value === "" ? "" : Number(e.target.value))}
                    value={n1}
                />
                <select
                    ref={opRef}
                    className="text-3xl text-center p-1"
                    onChange={e => SetOp(e.target.value)}
                    
                >
                    <option value="">Műveletek</option>
                    <option value="+">+</option>
                    <option value="-">-</option>
                    <option value="*">*</option>
                    <option value="/">/</option>
                </select>
                <input
                    ref={n2Ref}
                    type="number"
                    placeholder="Második szám"
                    className="text-3xl text-center p-1 shadow-xl/30 shadow-black-50/50"
                    onChange={e => setN2(e.target.value === "" ? "" : Number(e.target.value))}
                    value={n2}
                />
                <input
                    type="number"
                    placeholder="Eredmény"
                    readOnly
                    className={`${darkT ? "text-white":"text-black"}text-3xl text-center p-1`}
                    value={result === null ? "" : result}
                />
            </article>
            <div className="buttons flex justify-around gap-20 w-full">
                <button
                    type="submit"
                    className={`${darkT? "bg-indigo-800 text-lg hover:bg-indigo-900 text-white" : "bg-indigo-400 text-lg hover:bg-indigo-600  text-black"} px-1 py-1 rounded-lg   text-amber-50 w-full shadow-md shadow-black cursor-pointer`}
                >Számolás</button>
                <button
                    onClick={handleReset}
                    type="button"
                    className={`${darkT? "bg-pink-800 text-lg hover:bg-pink-900 text-white": "bg-pink-400 text-lg hover:bg-pink-600 text-black"}  px-1 py-1 rounded-lg shadow-md shadow-black text-amber-50 w-full cursor-pointer`}

                >Törlés</button>
            </div>
            <section>
          <h3 className='text-xl'>{history.length>0?"Korábbi műveletek": ""}</h3>
          <ul>
            {history.map((h, i)=><PrevCalc key={i} item = {h}/>)}
          </ul>
        </section>
        </form>
    )
}

export default Calculator
