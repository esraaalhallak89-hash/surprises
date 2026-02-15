import { useEffect, useRef } from "react";
import "./love.css";
import person from "../assets/biubiubiu.gif"

const blk_pitn: Record<string, number[][]> = {
    block1: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block2: [[0, 1], [0, 0], [-1, 0], [0, -1]],
    block3: [[-1, 1], [0, 0], [-1, 0], [-1, -1]],
    block4: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block5: [[-1, 1], [0, 0], [-1, 0], [0, -1]],
    block6: [[0, -1], [0, 0], [-1, 0], [1, -1]],
    block7: [[-1, -1], [0, 0], [-1, 0], [1, 0]],
    block8: [[-1, 1], [0, 0], [-1, 0], [-1, -1]],
    block9: [[0, -1], [0, 0], [-1, 0], [1, 0]],
    block10: [[-1, 1], [0, 0], [-1, 0], [1, 0]],
    block11: [[2, 0], [0, 0], [-1, 0], [1, 0]],
    block12: [[0, 1], [0, 0], [-1, 0], [0, -1]],
    block13: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block14: [[1, 1], [0, 0], [-1, 0], [1, 0]],
    block15: [[1, -1], [0, 0], [-1, 0], [1, 0]],
    block16: [[-1, -1], [0, 0], [-1, 0], [1, 0]],
    block17: [[0, 1], [0, 0], [-1, 0], [0, -1]],
    block18: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block19: [[0, -1], [0, 0], [-1, 0], [1, 0]],
    block20: [[1, -1], [0, 0], [-1, 0], [1, 0]],
    block21: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block22: [[1, 1], [0, 0], [-1, 0], [1, 0]],
    block23: [[0, 2], [0, 0], [0, -1], [0, 1]]
};

const offset_pitn: Record<string, number[]> = {
    block1: [5, 3],
    block2: [5, 1],
    block3: [3, 4],
    block4: [3, 2],
    block5: [3, -1],
    block6: [2, 5],
    block7: [2, 1],
    block8: [1, -1],
    block9: [1, -3],
    block10: [1, 2],
    block11: [0, 3],
    block12: [0, 0],
    block13: [-1, -4],
    block14: [0, -2],
    block15: [-2, 4],
    block16: [-2, 2],
    block17: [-2, 0],
    block18: [-3, -2],
    block19: [-4, 0],
    block20: [-3, 5],
    block21: [-5, 3],
    block22: [-4, 1],
    block23: [-6, 1]
};

export default function Love() {
    const loveRef = useRef<HTMLDivElement>(null);
    const blockRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const love = loveRef.current!;
        const block = blockRef.current!;
        let index = 0;
        let timer: any;

        block.style.top = "50%";
        block.style.left = "50%";
        block.style.margin = "-20px 0 0 -20px";

        const block_left = parseFloat(getComputedStyle(block).left);
        const block_top = parseFloat(getComputedStyle(block).top);

        function Next() {
            index++;
            if (index >= 24) {
                clearInterval(timer);
                Rise();
                return;
            }

            block.style.visibility = "visible";

            block.style.left =
                block_left + 40 * offset_pitn["block" + index][0] + "px";
            block.style.top =
                block_top - 40 * offset_pitn["block" + index][1] + "px";

            for (let i = 0; i < block.children.length; i++) {
                const child = block.children[i] as HTMLElement;
                child.style.left =
                    blk_pitn["block" + index][i][0] * -40 + "px";
                child.style.top =
                    blk_pitn["block" + index][i][1] * -40 + "px";
            }

            const clone = block.cloneNode(true);
            love.appendChild(clone);
        }

        function Rise() {
            let distance = 0;
            const target = 120;
            const speed = 1;
            const love_top = parseFloat(getComputedStyle(love).top);

            const timer2 = setInterval(() => {
                distance += speed;
                if (distance >= target) clearInterval(timer2);
                love.style.top = love_top - distance + "px";
            }, 22);
        }

        setTimeout(() => {
            timer = setInterval(Next, 300);
        }, 10000); // نفس مدة الأنيميشن
    }, []);

    return (
        <>
            <div className="person">
                <img src={person} alt="person" className="person-gif" />
            </div>

            <div className="love" ref={loveRef}>
                <div className="block" ref={blockRef}>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
            </div>
        </>
    );
}