import React from "react";
import { useGame } from "../GameContext";

export function WaitingStep() {
    const { goNext, goPrev } = useGame();

    return (
        <div>
            <h2>Ожидание анализа</h2>
            <p>
                Образец принят. Лаборатория выполняет анализ… Здесь позже добавим
                мини-игру/таймер и кнопку «Пройти анкету».
            </p>
            <div style={{ marginTop: 16 }}>
                <button onClick={goPrev}>Назад</button>
                <button onClick={goNext}>Пройти анкету</button>
            </div>
        </div>
    );
}
