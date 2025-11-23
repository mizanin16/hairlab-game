import React from "react";
import { useGame } from "../GameContext";

export function WelcomeStep() {
    const { goNext } = useGame();

    return (
        <div>
            <h1>HairLab: Элементный квест</h1>
            <p>
                Добро пожаловать в симуляцию элементного анализа волос. Пройди путь
                от выбора региона до персональных рекомендаций по питанию.
            </p>
            <button onClick={goNext}>Начать</button>
        </div>
    );
}
