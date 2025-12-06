import React, { useMemo, useState } from 'react'

const UseMemo = () => {
    const [count1, setcount1] = useState(0)
    const [count2, setcount2] = useState(0)

    function Incrementcount1() {
        setcount1(count1 + 1)
    }

    function Incrementcount2() {
        setcount2(count2 + 1)
    }

    // function evenOrodd(){
    //     let i=0;
    //     while(i<200000000) i++;
    //     return count1%2===0
    // }

    const evenOrodd = useMemo(() => {
        let i = 0;
        while (i < 2000000000) i++;
        return count1 % 2 === 0
    }, [count1])

    return (
        <div>
            <button onClick={Incrementcount1}>Counter 1: {count1}</button>
            <span>{evenOrodd ? "Even" : "odd"}</span><br /><br />
            <button onClick={Incrementcount2}>Counter 2: {count2}</button>

        </div>
    )
}

export default UseMemo