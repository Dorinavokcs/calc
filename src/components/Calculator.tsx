import React, { useRef, useState, useEffect } from "react"

const Calculator: React.FC = () => {
    const [n1, setN1] = useState<number | string>("");
    const [n2, setN2] = useState<number | string>("");
    const [op, SetOp] = useState<string>("");
    const [result, setResult] = useState<number | string | null>("");

    const n1Ref = useRef<HTMLInputElement | null>(null)
    const n2Ref = useRef<HTMLInputElement | null>(null)
    const opRef = useRef<HTMLSelectElement | null>(null)

    useEffect(() => {
        n1Ref.current?.focus();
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
            className="w-[60vw] flex flex-col gap-5 items-center">
            <article>
                <input
                    ref={n1Ref}
                    type="number"
                    placeholder="Első szám"
                    className="text-3xl text-center p-1 shadow-lg shadow-indigo-600/50"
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
                    className="text-3xl text-center p-1 shadow-lg shadow-indigo-500/50"
                    onChange={e => setN2(e.target.value === "" ? "" : Number(e.target.value))}
                    value={n2}
                />
                <input
                    type="number"
                    placeholder="Eredmény"
                    readOnly
                    className="text-3xl text-center p-1"
                    value={result === null ? "" : result}
                />
            </article>
            <div className="buttons flex justify-around gap-20 w-full">
                <button
                    type="submit"
                    className="px-1 py-1 rounded-lg bg-indigo-400 text-lg hover:bg-indigo-600  text-amber-50 w-full shadow-md shadow-black"
                >Számolás</button>
                <button
                    onClick={handleReset}
                    type="button"
                    className="px-1 py-1 rounded-lg bg-pink-400 text-lg hover:bg-pink-600 shadow-md shadow-black text-amber-50 w-full"

                >Törlés</button>
            </div>
        </form>
    )
}

export default Calculator
