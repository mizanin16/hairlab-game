import React, { createContext, useContext, useState } from "react";

export const GAME_STEPS = [
    "welcome",
    "region",
    "regionStats",
    "instructions",
    "labs",
    "waiting",
    "questionnaire",
    "analysis",
    "recommendations",
];

const GameContext = createContext(null);

export function GameProvider({ children }) {
    const [step, setStep] = useState("welcome");

    const [region, setRegion] = useState(null);
    const [regionalProfile, setRegionalProfile] = useState(null);
    const [questionnaireAnswers, setQuestionnaireAnswers] = useState({});
    const [userProfile, setUserProfile] = useState(null);

    const [scores, setScores] = useState({
        reputation: 0,
        accuracy: 0,
        science: 0,
    });

    const goToStep = (stepName) => {
        if (GAME_STEPS.includes(stepName)) {
            setStep(stepName);
        }
    };

    const goNext = () => {
        const currentIndex = GAME_STEPS.indexOf(step);
        if (currentIndex < GAME_STEPS.length - 1) {
            setStep(GAME_STEPS[currentIndex + 1]);
        }
    };

    const goPrev = () => {
        const currentIndex = GAME_STEPS.indexOf(step);
        if (currentIndex > 0) {
            setStep(GAME_STEPS[currentIndex - 1]);
        }
    };

    const addScore = (type, value) => {
        setScores((prev) => ({
            ...prev,
            [type]: Math.max(0, (prev[type] || 0) + value),
        }));
    };

    const value = {
        step,
        goToStep,
        goNext,
        goPrev,
        region,
        setRegion,
        regionalProfile,
        setRegionalProfile,
        questionnaireAnswers,
        setQuestionnaireAnswers,
        userProfile,
        setUserProfile,
        scores,
        addScore,
    };


    return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
    const ctx = useContext(GameContext);
    if (!ctx) {
        throw new Error("useGame must be used within GameProvider");
    }
    return ctx;
}
