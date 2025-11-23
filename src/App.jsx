import React from "react";
import { GameProvider, useGame } from "./game/GameContext";
import { StepProgress } from "./game/steps/StepProgress";
import { WelcomeStep } from "./game/steps/WelcomeStep";
import { RegionStep } from "./game/steps/RegionStep";
import { RegionStatsStep } from "./game/steps/RegionStatsStep";
import { InstructionsStep } from "./game/steps/InstructionsStep";
import { LabsStep } from "./game/steps/LabsStep";
import { WaitingStep } from "./game/steps/WaitingStep";
import { QuestionnaireStep } from "./game/steps/QuestionnaireStep";
import { AnalysisStep } from "./game/steps/AnalysisStep";
import { RecommendationsStep } from "./game/steps/RecommendationsStep";


function GameShell() {
    const { step, scores } = useGame();

    const renderStep = () => {
        switch (step) {
            case "welcome":
                return <WelcomeStep />;
            case "region":
                return <RegionStep />;
            case "regionStats":
                return <RegionStatsStep />;
            case "instructions":
                return <InstructionsStep />;
            case "labs":
                return <LabsStep />;
            case "waiting":
                return <WaitingStep />;
            case "questionnaire":
                return <QuestionnaireStep />;
            case "analysis":
                return <AnalysisStep />;
            case "recommendations":
                return <RecommendationsStep />;
            default:
                return <div>Неизвестный шаг</div>;
        }
    };

    return (
        <div
            style={{
                maxWidth: "800px",
                margin: "0 auto",
                padding: "24px 16px 40px",
            }}
        >
            <StepProgress />

            <div
                style={{
                    marginBottom: "16px",
                    fontSize: "12px",
                    opacity: 0.7,
                    display: "flex",
                    gap: "12px",
                }}
            >
                <span>Репутация: {scores.reputation}</span>
                <span>Точность: {scores.accuracy}</span>
                <span>Научность: {scores.science}</span>
            </div>

            <div
                style={{
                    padding: "16px",
                    borderRadius: "12px",
                    border: "1px solid #ddd",
                    background: "#fafafa",
                }}
            >
                {renderStep()}
            </div>
        </div>
    );
}

export default function App() {
    return (
        <GameProvider>
            <GameShell />
        </GameProvider>
    );
}
