/* eslint-disable */
import { TypeStore } from "@needle-tools/engine"

// Import types
import { orangeGame } from "../scripts/orangeGame.js";
import { RulesCanvas } from "../scripts/RulesCanvas.js";

// Register types
TypeStore.add("orangeGame", orangeGame);
TypeStore.add("RulesCanvas", RulesCanvas);
